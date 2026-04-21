import express from "express";
const router = express.Router();

import * as prescriptionController from "./prescription.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--create prescription--//
router
  .route("/")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.DOCTOR]),
    tryCatchHandler(prescriptionController.handleCreatePrescription),
    send_Response,
  );

//--get prescription history--//
router
  .route("/history")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.DOCTOR]),
    tryCatchHandler(prescriptionController.handleGetPrescriptionHistory),
    send_Response,
  );

export default router;
