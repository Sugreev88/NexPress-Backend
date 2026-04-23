import express from "express";
const router = express.Router();

import * as tripController from "./trip.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--add trip details--//
router
  .route("/")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(tripController.handleAddTripDetails),
    send_Response,
  );

//--get trip details--//
router
  .route("/")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(tripController.handleGetTripDetails),
    send_Response,
  );

//--get trip fare--//
router
  .route("/fare")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(tripController.handleGetTripFare),
    send_Response,
  );

//--accept trip request --//
router
  .route("/request/accept")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.DRIVER]),
    tryCatchHandler(tripController.handleAcceptTripRequest),
    send_Response,
  );

export default router;
