import express from "express";
const router = express.Router();

import * as notificationController from "./notification.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--get notifications--//
router
  .route("/")
  .get(
    verifyLogintoken,
    allowedRoles([
      USER_ROLES.CUSTOMER,
      USER_ROLES.PHARMACY,
      USER_ROLES.DRIVER,
      USER_ROLES.DOCTOR,
    ]),
    tryCatchHandler(notificationController.handleGetNotifications),
    send_Response,
  );

//--update notification settings--//
router
  .route("/setting")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(notificationController.handleUpdateNotificationSettings),
    send_Response,
  );

//--get notification settings--//
router
  .route("/setting")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(notificationController.handleGetNotificationSettings),
    send_Response,
  );

export default router;
