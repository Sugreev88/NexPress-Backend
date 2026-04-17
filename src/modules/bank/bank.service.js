import { USER_ROLES } from "../../constants/index.js";
import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { bankRepository } from "./bank.repository.js";

//--update bank detail--//
export const updateBankDetails = async (data) => {
  const { userId } = data;
  const filter = { userId: userId };
  const options = { upsert: true, new: true };
  return await bankRepository.findAndUpdateBank({ filter, data, options });
};

//--fetch bank details by id--//
export const fetchBankDetails = async ({ userId }) => {
  const filter = { userId: userId };
  return await bankRepository.findBank({ filter });
};
