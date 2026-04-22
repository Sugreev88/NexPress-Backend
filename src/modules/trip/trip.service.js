import { fetchFareRule } from "../fare-rules/fare-rules.service.js";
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
  const fareRules = await fetchFareRule({ subCategoryId });
  const fareDetails = await calculateFare({
    pickupLocation,
    dropOffLocation,
    fareRules,
  });
  return fareDetails;
};
