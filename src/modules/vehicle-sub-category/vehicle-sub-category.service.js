import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { fetchCategoryDetails } from "../vehicle-category/vehicle-category.service.js";
import { vehicleSubCategoryRepository } from "./vehicle-sub-category.repository.js";

//--add vehicle sub category details--//
export const addVehicleSubCategoryDetails = async (data) => {
  const { categoryId } = data;

  //check category exists
  const categoryDetails = await fetchCategoryDetails({ categoryId });
  if (!categoryDetails) ThrowError(`invalid_cat_id`);

  return await vehicleSubCategoryRepository.createVehicleSubCategory(data);
};

//--update vehicle sub category detail--//
export const updateVehicleSubCategoryDetails = async (data) => {
  const { id, categoryId } = data;

  //check category exists
  if (categoryId) {
    const categoryDetails = await fetchCategoryDetails({ categoryId });
    if (!categoryDetails) ThrowError(`invalid_cat_id`);
  }

  const filter = { _id: id, ...DEFAULT_FILTER };
  const options = { new: true };
  const updatedDetails =
    await vehicleSubCategoryRepository.findAndUpdateVehicleSubCategory({
      filter,
      data,
      options,
    });
  if (!updatedDetails) ThrowError(`invalid_id`);
  return updatedDetails;
};

//--fetch vehicleSubCategory details by id--//
export const fetchVehicleSubCategoryDetails = async (data) => {
  const { id } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    ...DEFAULT_FILTER,
  };

  const pipeline = [
    { $match: filter },
    {
      $lookup: {
        from: "vehicle_categories",
        let: { categoryId: "$categoryId" },
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$_id", "$$categoryId"] },
            },
          },
        ],
        as: "categoryDetails",
      },
    },
    {
      $unwind: {
        path: "$categoryDetails",
        preserveNullAndEmptyArrays: true,
      },
    },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details
  const vehicleSubCategoryDetails =
    await vehicleSubCategoryRepository.VehicleSubCategoryAggregation({
      pipeline,
    });

  return id ? vehicleSubCategoryDetails[0] : vehicleSubCategoryDetails;
};

//--fetch sub category details--//
export const fetchSubCategoryDetails = async ({
  subCategoryId,
  categoryId,
}) => {
  const filter = {
    _id: subCategoryId,
    ...(categoryId ? { categoryId } : {}),
    ...DEFAULT_FILTER,
  };
  return await vehicleSubCategoryRepository.findVehicleSubCategory({ filter });
};
