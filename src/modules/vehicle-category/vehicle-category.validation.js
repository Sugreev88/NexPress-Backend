import Joi from "joi";
import { VALID_RECORD_STATUS } from "../../constants/index.js";

//--add vehicle type validator--//
const addVehicleCategoryValidator = Joi.object({
  categoryName: Joi.string().required().trim(),
}).required();

//--update vehicle type validator--//
const updateVehicleCategoryValidator = Joi.object({
  id: Joi.string().required().trim(),
  categoryName: Joi.string().trim(),
  recordStatus: Joi.number()
    .strict()
    .valid(...VALID_RECORD_STATUS),
}).required();

export { addVehicleCategoryValidator, updateVehicleCategoryValidator };
