import Joi from "joi";
import { RECORD_STATUS } from "../../constants/index.js";

//--add medicine validator--//
const addMedicineValidator = Joi.object({
  medicineName: Joi.string().required().trim(),
  images: Joi.array().items(Joi.string().required().trim()).min(1).required(),
  categoryId: Joi.string().required().trim(),
  mrp: Joi.number().strict().required().positive(),
  discountedPrice: Joi.number().strict().positive(),
  quantity: Joi.number().required().strict().positive(),
  expiryDate: Joi.string().required().trim(),
}).required();

//--update medicine validator--//
const updateMedicineValidator = Joi.object({
  id: Joi.string().required().trim(),
  medicineName: Joi.string().trim(),
  images: Joi.array().items(Joi.string().required().trim()),
  categoryId: Joi.string().trim(),
  mrp: Joi.number().strict().positive(),
  discountedPrice: Joi.number().strict().positive(),
  quantity: Joi.number().strict().positive(),
  expiryDate: Joi.string().trim(),
  recordStatus: Joi.number().strict().valid(RECORD_STATUS.DELETED),
}).required();

export { addMedicineValidator, updateMedicineValidator };
