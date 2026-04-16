import mongoose from "mongoose";
import {
  STATUS,
  VALID_STATUS,
  VALID_NOTIFICATION_TYPES,
} from "../../constants/index.js";

const NotificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    notificationType: {
      type: Number,
      enum: VALID_NOTIFICATION_TYPES,
    },
    notificationData: {
      type: Map,
    },
    readStatus: {
      type: Number,
      enum: VALID_STATUS,
      default: STATUS.FALSE,
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    userId: {
      required: true,
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true },
);

const NotificationModel = mongoose.model("notifications", NotificationSchema);
export default NotificationModel;
