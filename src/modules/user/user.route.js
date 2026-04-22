import express from "express";
const router = express.Router();

import * as authController from "../user/user.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--register profile--//
router
  .route("/profile")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.DOCTOR, USER_ROLES.DRIVER, USER_ROLES.PHARMACY]),
    tryCatchHandler(authController.handleUserProfileRegistartion),
    send_Response,
  );

//--update user online status--//
router
  .route("/online-status")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.DOCTOR, USER_ROLES.DRIVER]),
    tryCatchHandler(authController.handleUserOnlineStatus),
    send_Response,
  );

//--update user location--//
router
  .route("/location")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.DRIVER]),
    tryCatchHandler(authController.handleUserLocation),
    send_Response,
  );

export default router;
