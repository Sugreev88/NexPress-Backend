import Joi from "joi";
import { RECORD_STATUS } from "../../constants/index.js";

//--add cart validator--//
const addcartValidator = Joi.object({
  productId: Joi.string().required().trim(),
}).required();

//--update cart validator--//
const updatecartValidator = Joi.object({
  id: Joi.string().required().trim(),
  cartName: Joi.string().trim(),
  images: Joi.array().items(Joi.string().required().trim()),
  categoryId: Joi.string().trim(),
  price: Joi.number().strict().positive(),
  quantity: Joi.number().strict().positive(),
  expiryDate: Joi.string().trim(),
  recordStatus: Joi.number().strict().valid(RECORD_STATUS.DELETED),
}).required();

export { addcartValidator, updatecartValidator };
