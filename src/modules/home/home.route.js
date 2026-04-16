import express from "express";
const router = express.Router();

import * as homeController from "./home.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--get home page details--//
router
  .route("/")
  .get(
    verifyLogintoken,
    allowedRoles([
      USER_ROLES.CUSTOMER,
      USER_ROLES.PHARMACY,
      USER_ROLES.DOCTOR,
      USER_ROLES.DRIVER,
    ]),
    tryCatchHandler(homeController.handleGetHomePage),
    send_Response,
  );

export default router;
