import Joi from "joi";
import { VALID_RECORD_STATUS } from "../../constants/index.js";

//--add vehicle sub category validator--//
const addFareRulesValidator = Joi.object({
  subCategoryId: Joi.string().required().trim(),
  perKmFare: Joi.number().required().strict().positive(),
  baseFare: Joi.number().required().strict().positive(),
  trafficSurgePerMin: Joi.number().required().strict().positive(),
  weatherBasedSurge: Joi.number().required().strict().positive(),
}).required();

//--update vehicle sub category validator--//
const updateFareRulesValidator = Joi.object({
  id: Joi.string().required().trim(),
  subCategoryId: Joi.string().trim(),
  perKmFare: Joi.number().strict().positive(),
  baseFare: Joi.number().strict().positive(),
  trafficSurgePerMin: Joi.number().strict().positive(),
  weatherBasedSurge: Joi.number().strict().positive(),
  recordStatus: Joi.number()
    .strict()
    .valid(...VALID_RECORD_STATUS),
}).required();

export { addFareRulesValidator, updateFareRulesValidator };
