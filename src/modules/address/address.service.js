import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { addressRepository } from "./address.repository.js";

//--add address--//
export const addAddress = async (data) => {
  return await addressRepository.createAddress(data);
};

//--fetch addresss--//
export const fetchAddresss = async (data) => {
  const { id, userId } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    userId: userId,
    ...DEFAULT_FILTER,
  };
  const pipeline = [
    { $match: filter },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details and count
  const details = await addressRepository.AddressAggregation({ pipeline });

  return id ? details[0] : details;
};

//--update addresss--//
export const updateAddresss = async (data) => {
  const { id } = data;
  const filter = {
    _id: id,
    ...DEFAULT_FILTER,
  };
  const options = { new: true };
  const updatedDetails = await addressRepository.findAndUpdateAddress({
    filter,
    data,
    options,
  });
  if (!updatedDetails) ThrowError(`invalid_id`);
  return updatedDetails;
};
