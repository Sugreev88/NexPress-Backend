import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { vehicleCategoryRepository } from "./vehicle-category.repository.js";

//--add vehicle type detail--//
export const addVehicleCategoryDetails = async (data) => {
  return await vehicleCategoryRepository.createVehicleCategory(data);
};

//--update vehicle type detail--//
export const updateVehicleCategoryDetails = async (data) => {
  const { id } = data;
  const filter = { _id: id, ...DEFAULT_FILTER };
  const options = { new: true };
  const updatedDetails =
    await vehicleCategoryRepository.findAndUpdateVehicleCategory({
      filter,
      data,
      options,
    });
  if (!updatedDetails) ThrowError(`invalid_id`);
  return updatedDetails;
};

//--fetch vehicleCategory details by id--//
export const fetchVehicleCategoryDetails = async (data) => {
  const { id } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    ...DEFAULT_FILTER,
  };

  const pipeline = [
    { $match: filter },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details
  const vehicleCategoryDetails =
    await vehicleCategoryRepository.VehicleCategoryAggregation({
      pipeline,
    });

  return id ? vehicleCategoryDetails[0] : vehicleCategoryDetails;
};

//--fetch category details--//
export const fetchCategoryDetails = async ({ categoryId }) => {
  const filter = { _id: categoryId, ...DEFAULT_FILTER };
  return await vehicleCategoryRepository.findVehicleCategory({ filter });
};
