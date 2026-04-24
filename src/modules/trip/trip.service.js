import {
  RECORD_STATUS,
  RIDE_SEARCH_AREA,
  SOCKET_EVENTS,
  STATUS,
  TRIP_STATUS,
  USER_ROLES,
} from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import { sendRequestToNearbyDriversQueue } from "../../infrastructure/queue/trip.queue.js";
import { emitEvent, getIO } from "../../infrastructure/socket/socket.js";
import { convertToObjectId } from "../auth/auth.helper.js";
import { fetchFareRule } from "../fare-rules/fare-rules.service.js";
import { driverProfileRepository } from "../user/driver/driver-profile.repository.js";
import { userRepository } from "../user/user.repository.js";
import { fetchSubCategoryDetails } from "../vehicle-sub-category/vehicle-sub-category.service.js";
import { calculateFare } from "./trip.helper.js";
import { tripRepository } from "./trip.repository.js";

//--add trip detail--//
export const addTripDetails = async (data) => {
  const { fareDetails } = data;

  //add trip details
  data.tripStatusLogs = [
    {
      tripStatus: TRIP_STATUS.PENDING,
    },
  ];
  data.initialTripDetails = fareDetails;
  const tripDetails = await tripRepository.createTrip(data);

  //add trip request job in queue
  data.tripId = tripDetails._id;
  await addTripRequestJobInQueue(data);
  return tripDetails;
};

//--fetch trip details by id--//
export const fetchTripDetails = async ({ userId }) => {
  const filter = { userId: userId };
  return await tripRepository.findTrip({ filter });
};

//--get fare--//
export const getTripFare = async (data) => {
  const { subCategoryId, pickupLocation, dropOffLocation } = data;

  //fetch fare rules and sub category details
  const [fareRules, subCategoryDetails] = await Promise.all([
    fetchFareRule({ subCategoryId }),
    fetchSubCategoryDetails({ subCategoryId }),
  ]);
  const seatingCapacity = subCategoryDetails?.seatingCapacity;

  //calculate fare
  const fareDetails = await calculateFare({
    pickupLocation,
    dropOffLocation,
    fareRules,
  });
  fareDetails.seatingCapacity = seatingCapacity;
  return fareDetails;
};

//--nearby active drivers--//
const nearbyActiveDrivers = async (data) => {
  const { pickupLocation, subCategoryId } = data;
  const { latitude, longitude } = pickupLocation?.pinpoint;
  const pipeline = [
    {
      $geoNear: {
        near: {
          type: "Point",
          coordinates: [longitude, latitude], // IMPORTANT: [lng, lat]
        },
        distanceField: "distance", // distance in meters
        maxDistance: RIDE_SEARCH_AREA.INITIAL,
        spherical: true,
        query: {
          role: USER_ROLES.DRIVER,
          recordStatus: { $in: [RECORD_STATUS.ACTIVE] },
          onlineStatus: STATUS.TRUE,
        },
      },
    },
    {
      $addFields: {
        distanceInKm: {
          $round: [{ $divide: ["$distance", 1000] }, 2],
        },
      },
    },
    {
      $lookup: {
        from: "driver_profiles",
        let: { userId: "$_id" }, // array of productIds
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$userId", "$$userId"] }, // match all products
            },
          },
          { $project: { carInfo: 1 } },
        ],
        as: "driverProfileDetails",
      },
    },
    {
      $unwind: {
        path: "$driverProfileDetails",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $match: {
        "driverProfileDetails.carInfo.vehicleSubCategoryId":
          convertToObjectId(subCategoryId),
      },
    },
    {
      $project: {
        socketId: 1,
        distanceInKm: 1,
        driverProfileDetails: 1,
      },
    },
    {
      $sort: { distance: 1 }, // nearest first
    },
  ];

  const driverDetails = await userRepository.userAggregation({ pipeline });
  return driverDetails;
};

//--send trip request to nearby drivers--//
export const sendRequestToNearbyDrivers = async (data) => {
  const { userId, pickupLocation, dropOffLocation, fareDetails, tripId } = data;
  const io = getIO();

  //find nearby drivers
  const nearbyDrivers = await nearbyActiveDrivers(data);
  const customerDetails = await userRepository.findUser({
    filter: { _id: userId },
    projection: { fullName: 1, photo: 1 },
  });

  //fetch socket ids of active drivers
  const socketIds = [];
  for (const driver of nearbyDrivers) {
    if (driver?.socketId) {
      socketIds.push(driver.socketId);
    }
  }

  //trip request data
  const tripRequestData = {
    name: customerDetails?.fullName,
    photo: customerDetails?.photo,
    pickupLocation,
    dropOffLocation,
    fareDetails,
    tripId,
  };

  //send trip request event to drivers
  if (socketIds.length > 0) {
    io.to(socketIds).emit(SOCKET_EVENTS.TRIP_REQUEST, {
      details: tripRequestData,
    });
  }
  return;
};

//--add trip request job in queue--//
const addTripRequestJobInQueue = async (data) => {
  await sendRequestToNearbyDriversQueue.add(
    "PROCESS_CUSTOMER_TRIP_REQUESTS",
    data,
    {
      // attempts: 3,
      // backoff: {
      //   type: "exponential",
      //   delay: 5000,
      // },
      removeOnComplete: true,
      removeOnFail: true,
    },
  );
  return;
};

export const acceptTripRequest = async (data) => {
  const { tripId, userId, role } = data;
  switch (role) {
    case USER_ROLES.DRIVER:
      await sendDriverAcceptTripRequestEvent({ tripId, userId, role });
      break;
    case USER_ROLES.CUSTOMER:
      await customerAcceptTrip({ tripId, userId, role });
      break;
  }
};

//--driver accept trip request--//
export const sendDriverAcceptTripRequestEvent = async (data) => {
  const { tripId, userId } = data;

  //find trip details
  const tripDetails = await tripRepository.findTrip({
    filter: { _id: tripId, tripStatus: TRIP_STATUS.PENDING },
  });
  if (!tripDetails) ThrowError(`invalid_trip_id`);
  const customerUserId = tripDetails?.userId;

  //find driver details and customer details
  const [customerDetails, driverDetails, driverProfileDetails] =
    await Promise.all([
      userRepository.findUser({
        filter: { _id: customerUserId },
        projection: { socketId: 1 },
      }),
      userRepository.findUser({
        filter: { _id: userId },
        projection: { fullName: 1, photo: 1 },
      }),
      driverProfileRepository.findDriverProfile({
        filter: { userId: userId },
      }),
    ]);

  //send event back to customer
  const customerSocketId = customerDetails?.socketId;
  const eventData = {
    eventName: SOCKET_EVENTS.TRIP_REQUEST_ACCEPTED_BY_DRIVER,
    socketIds: customerSocketId,
    data: {
      driverDetails: driverDetails,
      carInfo: driverProfileDetails?.carInfo,
      tripDetails: tripDetails,
    },
  };
  emitEvent(eventData);
  return;
};

//--customer accept trip--//
const customerAcceptTrip = async (data) => {
  const { tripId, userId } = data;

  //find trip details
  const tripDetails = await tripRepository.findTrip({
    filter: { _id: tripId, tripStatus: TRIP_STATUS.PENDING },
  });
  if (!tripDetails) ThrowError(`invalid_trip_id`);
  const driverUserId = tripDetails?.driverId;

  //find driver details and customer details
  const [driverDetails, customerDetails] = await Promise.all([
    userRepository.findUser({
      filter: { _id: driverUserId },
      projection: { socketId: 1 },
    }),
    userRepository.findUser({
      filter: { _id: userId },
      projection: { fullName: 1, photo: 1, phone },
    }),
  ]);

  //send event back to customer
  const driverSocketId = driverDetails?.socketId;
  const eventData = {
    eventName: SOCKET_EVENTS.TRIP_REQUEST_ACCEPTED_BY_USER,
    socketIds: driverSocketId,
    data: {
      customerDetails: customerDetails,
      tripDetails: tripDetails,
    },
  };
  emitEvent(eventData);

  //update trip status
  await tripRepository.findByIdAndUpdateTrip({
    id: tripId,
    data: { tripStatus: TRIP_STATUS.ACCEPTED },
  });

  return;
};
