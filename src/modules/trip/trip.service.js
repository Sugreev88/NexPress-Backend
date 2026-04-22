import { getIO } from "../../core/socket/socket.js";
import { fetchFareRule } from "../fare-rules/fare-rules.service.js";
import { fetchSubCategoryDetails } from "../vehicle-sub-category/vehicle-sub-category.service.js";
import { calculateFare } from "./trip.helper.js";
import { tripRepository } from "./trip.repository.js";

//--update trip detail--//
export const updateTripDetails = async (data) => {
  const { userId } = data;
  const filter = { userId: userId };
  const options = { upsert: true, new: true };
  return await tripRepository.findAndUpdateTrip({ filter, data, options });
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
