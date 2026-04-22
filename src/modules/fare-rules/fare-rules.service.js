import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { fetchSubCategoryDetails } from "../vehicle-sub-category/vehicle-sub-category.service.js";
import { fareRulesRepository } from "./fare-rules.repository.js";

//--add fare rules details--//
export const addFareRulesDetails = async (data) => {
  const { subCategoryId } = data;

  //check sub category exists
  const subCategoryDetails = await fetchSubCategoryDetails({
    subCategoryId,
  });
  if (!subCategoryDetails) ThrowError(`invalid_sub_cat_id`);

  return await fareRulesRepository.createFareRules(data);
};

//--update vehicle sub category detail--//
export const updateFareRulesDetails = async (data) => {
  const { id, subCategoryId } = data;

  //check sub category exists
  if (subCategoryId) {
    const subCategoryDetails = await fetchSubCategoryDetails({
      subCategoryId,
    });
    if (!subCategoryDetails) ThrowError(`invalid_sub_cat_id`);
  }

  const filter = { _id: id, ...DEFAULT_FILTER };
  const options = { new: true };
  const updatedDetails = await fareRulesRepository.findAndUpdateFareRules({
    filter,
    data,
    options,
  });
  if (!updatedDetails) ThrowError(`invalid_id`);
  return updatedDetails;
};

//--fetch fareRules details by id--//
export const fetchFareRulesDetails = async (data) => {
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
        let: { subCategoryId: "$subCategoryId" },
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$_id", "$$subCategoryId"] },
            },
          },
        ],
        as: "subCategoryDetails",
      },
    },
    {
      $unwind: {
        path: "$subCategoryDetails",
        preserveNullAndEmptyArrays: true,
      },
    },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details
  const fareRulesDetails = await fareRulesRepository.FareRulesAggregation({
    pipeline,
  });

  return id ? fareRulesDetails[0] : fareRulesDetails;
};

//--fetch fare rule--//
export const fetchFareRule = async ({ subCategoryId }) => {
  const filter = {
    subCategoryId: subCategoryId,
    ...DEFAULT_FILTER,
  };
  return await fareRulesRepository.findFareRules({ filter });
};
