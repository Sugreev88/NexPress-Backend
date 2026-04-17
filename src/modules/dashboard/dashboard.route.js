import express from "express";
const router = express.Router();

import * as dashboardController from "./dashboard.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--get home page details--//
router
  .route("/home")
  .get(
    verifyLogintoken,
    allowedRoles([
      USER_ROLES.CUSTOMER,
      USER_ROLES.PHARMACY,
      USER_ROLES.DOCTOR,
      USER_ROLES.DRIVER,
    ]),
    tryCatchHandler(dashboardController.handleGetHomePage),
    send_Response,
  );

//--get earning dashboard--//
router
  .route("/earning")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(dashboardController.handleGetEarningDashboard),
    send_Response,
  );

export default router;
