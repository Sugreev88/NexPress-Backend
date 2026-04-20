import Joi from "joi";
import { VALID_STATUS } from "../../constants/index.js";

//--add slot validator--//
const addSlotValidator = Joi.object({
  dates: Joi.array()
    .items({
      date: Joi.string().trim().required(),
      from: Joi.string().trim().required(),
      to: Joi.string().trim().required(),
    })
    .min(1)
    .required(),
  breakPeriod: Joi.array().items(
    Joi.object({
      from: Joi.string().trim().required(),
      to: Joi.string().trim().required(),
    }),
  ),
  slotDuration: Joi.number().strict().min(5).max(60).required(),
  syncedStatus: Joi.number()
    .strict()
    .valid(...VALID_STATUS)
    .required(),
}).required();

export { addSlotValidator };
