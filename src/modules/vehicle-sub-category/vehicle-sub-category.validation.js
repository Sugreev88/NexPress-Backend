import Joi from "joi";
import { VALID_RECORD_STATUS } from "../../constants/index.js";

//--add vehicle sub category validator--//
const addVehicleSubCategoryValidator = Joi.object({
  subCategoryName: Joi.string().required().trim(),
  seatingCapacity: Joi.number().required().strict().positive(),
  categoryId: Joi.string().required().trim(),
}).required();

//--update vehicle sub category validator--//
const updateVehicleSubCategoryValidator = Joi.object({
  id: Joi.string().required().trim(),
  subCategoryName: Joi.string().trim(),
  seatingCapacity: Joi.number().strict().positive(),
  categoryId: Joi.string().trim(),
  recordStatus: Joi.number()
    .strict()
    .valid(...VALID_RECORD_STATUS),
}).required();

export { addVehicleSubCategoryValidator, updateVehicleSubCategoryValidator };
