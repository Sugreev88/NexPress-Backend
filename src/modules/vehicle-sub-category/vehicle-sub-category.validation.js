import Joi from "joi";
import { VALID_RECORD_STATUS } from "../../constants/index.js";

//--add vehicle sub category validator--//
const addVehicleSubCategoryValidator = Joi.object({
  subCategoryName: Joi.string().required().trim(),
  categoryId: Joi.string().required().trim(),
}).required();

//--update vehicle sub category validator--//
const updateVehicleSubCategoryValidator = Joi.object({
  id: Joi.string().required().trim(),
  subCategoryName: Joi.string().trim(),
  categoryId: Joi.string().trim(),
  recordStatus: Joi.number()
    .strict()
    .valid(...VALID_RECORD_STATUS),
}).required();

export { addVehicleSubCategoryValidator, updateVehicleSubCategoryValidator };
