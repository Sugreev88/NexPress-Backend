import Joi from "joi";
import {
  VALID_DELIVERY_OPTIONS,
  VALID_ORDER_STATUS,
} from "../../constants/index.js";

//--palce notification validator--//
const placeNotificationValidator = Joi.object({
  deliveryOption: Joi.number()
    .required()
    .strict()
    .valid(...VALID_DELIVERY_OPTIONS),
  addressId: Joi.string().required().trim(),
}).required();

//--notification status update validator--//
const notificationStatusUpdateValidator = Joi.object({
  notificationStatus: Joi.number()
    .required()
    .strict()
    .valid(...VALID_ORDER_STATUS),
  notificationId: Joi.string().required().trim(),
}).required();

export { placeNotificationValidator, notificationStatusUpdateValidator };
