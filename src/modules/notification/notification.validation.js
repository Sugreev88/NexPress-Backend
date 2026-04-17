import Joi from "joi";
import { VALID_NOTIFICATION_TYPES } from "../../constants/index.js";

//--update notification setting validator--//
const updateNotificationSettingValidator = Joi.object({
  allowedNotifications: Joi.array()
    .items()
    .items(
      Joi.number()
        .required()
        .strict()
        .valid(...VALID_NOTIFICATION_TYPES),
    )
    .min(1)
    .required(),
}).required();

export { updateNotificationSettingValidator };
