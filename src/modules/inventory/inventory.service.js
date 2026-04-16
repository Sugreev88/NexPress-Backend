import { USER_ROLES } from "../../constants/index.js";
import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { inventoryRepository } from "./inventory.repository.js";

//--add medicine--//
export const addMedicine = async (data) => {
  return await inventoryRepository.createInventory(data);
};

//--fetch medicines--//
export const fetchMedicines = async (data) => {
  const { id, userId, search } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    userId: userId,
    ...DEFAULT_FILTER,
    ...(search
      ? {
          medicineName: {
            $regex: search,
            $options: "i", // case-insensitive
          },
        }
      : {}),
  };
  const pipeline = [
    { $match: filter },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details and count
  const details = await inventoryRepository.InventoryAggregation({ pipeline });

  return id ? details[0] : details;
};

//--update medicines--//
export const updateMedicines = async (data) => {
  const { id } = data;
  const filter = {
    _id: id,
    ...DEFAULT_FILTER,
  };
  const options = { new: true };
  const updatedDetails = await inventoryRepository.findAndUpdateInventory({
    filter,
    data,
    options,
  });
  if (!updatedDetails) ThrowError(`invalid_id`);
  return updatedDetails;
};

//--fetch medicine details by id--//
export const fetchMedicineDetailsById = async ({ id }) => {
  const filter = { _id: id, ...DEFAULT_FILTER };
  return await inventoryRepository.findInventory({ filter });
};

//--update inventory--//
export const updateInventory = async (data) => {
  const { products, type } = data;

  for (const product of products) {
    const { productId, quantity } = product;
    const filter = {
      _id: productId,
    };
    const dataToUpdate = {
      $inc: { quantity: type === "+ve" ? +quantity : -quantity }, // +ve or -ve
    };

    await inventoryRepository.updateInventory({
      filter,
      data: dataToUpdate,
    });
  }
  return;
};
