import mongoose from "mongoose";
import {
  STATUS,
  VALID_STATUS,
  VALID_NOTIFICATION_TYPES,
  NOTIFICATION_TYPES,
} from "../../constants/index.js";

const NotificationSettingsSchema = new mongoose.Schema(
  {
    allowedNotifications: [
      {
        type: Number,
        enum: VALID_NOTIFICATION_TYPES,
      },
    ],
    userId: {
      required: true,
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true },
);

const NotificationSettingModel = mongoose.model(
  "notification-settings",
  NotificationSettingsSchema,
);
export default NotificationSettingModel;
