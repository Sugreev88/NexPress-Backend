import express from "express";
const router = express.Router();

import * as consultationController from "./consultation.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  isIdExistsInReqQuery,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--get consultation categories--//
router
  .route("/categories")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(consultationController.handleGetConsultationCategories),
    send_Response,
  );

//--get available doctors--//
router
  .route("/doctors")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(consultationController.handleGetAvailableDoctors),
    send_Response,
  );

//--new consultation booking--//
router
  .route("/booking")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(consultationController.handleNewConsultationBooking),
    send_Response,
  );

//--get appointments--//
router
  .route("/appointments")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER, USER_ROLES.DOCTOR]),
    tryCatchHandler(consultationController.handleGetAppointments),
    send_Response,
  );

//--update booking join and end time--//
router
  .route("/booking/time")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER, USER_ROLES.DOCTOR]),
    tryCatchHandler(consultationController.handleConsultationJoiningStatus),
    send_Response,
  );

//--cancel consultation--//
router
  .route("/booking/cancel")
  .put(
    verifyLogintoken,
    isIdExistsInReqQuery,
    allowedRoles([USER_ROLES.DOCTOR]),
    tryCatchHandler(consultationController.handleConsultationCancellation),
    send_Response,
  );

export default router;
