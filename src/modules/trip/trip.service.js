import {
  RECORD_STATUS,
  RIDE_SEARCH_AREA,
  STATUS,
  USER_ROLES,
} from "../../constants/index.js";
import { sendRequestToNearbyDriversQueue } from "../../infrastructure/queue/trip.queue.js";
import { getIO } from "../../infrastructure/socket/socket.js";
import { convertToObjectId } from "../auth/auth.helper.js";
import { fetchFareRule } from "../fare-rules/fare-rules.service.js";
import { userRepository } from "../user/user.repository.js";
import { fetchSubCategoryDetails } from "../vehicle-sub-category/vehicle-sub-category.service.js";
import { calculateFare } from "./trip.helper.js";
import { tripRepository } from "./trip.repository.js";

//--update trip detail--//
export const addTripDetails = async (data) => {
  const { userId } = data;
  const filter = { userId: userId };
  const options = { upsert: true, new: true };
  //add trip request job in queue
  await addTripRequestJobInQueue(data);

  // return await nearbyActiveDrivers(data);
  return;
  // return await tripRepository.findAndUpdateTrip({ filter, data, options });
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
  const nearbyDrivers = await nearbyActiveDrivers(data);
  // console.log(nearbyDrivers, "kjhgfdsdfgh");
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
