import Joi from "joi";
import { RECORD_STATUS, VALID_ADDRESS_TYPE } from "../../constants/index.js";

//--add address validator--//
const addAddressValidator = Joi.object({
  addressLineOne: Joi.string().required().trim(),
  appartment: Joi.string().required().trim(),
  pincode: Joi.number().strict().required().positive(),
  addresstype: Joi.number()
    .required()
    .strict()
    .valid(...VALID_ADDRESS_TYPE),
}).required();

//--update address validator--//
const updateAddressValidator = Joi.object({
  id: Joi.string().required().trim(),
  addressLineOne: Joi.string().trim(),
  appartment: Joi.string().trim(),
  pincode: Joi.number().strict().positive(),
  addresstype: Joi.number()
    .strict()
    .valid(...VALID_ADDRESS_TYPE),
}).required();

export { addAddressValidator, updateAddressValidator };
