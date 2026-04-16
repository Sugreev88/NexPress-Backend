import Joi from "joi";
import {
  VALID_DELIVERY_OPTIONS,
  VALID_ORDER_STATUS,
} from "../../constants/index.js";

//--palce order validator--//
const placeOrderValidator = Joi.object({
  deliveryOption: Joi.number()
    .required()
    .strict()
    .valid(...VALID_DELIVERY_OPTIONS),
  addressId: Joi.string().required().trim(),
}).required();

//--order status update validator--//
const orderStatusUpdateValidator = Joi.object({
  orderStatus: Joi.number()
    .required()
    .strict()
    .valid(...VALID_ORDER_STATUS),
  orderId: Joi.string().required().trim(),
}).required();

export { placeOrderValidator, orderStatusUpdateValidator };
