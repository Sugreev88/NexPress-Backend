import express from "express";
const router = express.Router();

import * as bankController from "./bank.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--add bank details--//
router
  .route("/")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(bankController.handleAddBankDetails),
    send_Response,
  );

//--get bank details--//
router
  .route("/")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(bankController.handleGetBankDetails),
    send_Response,
  );

export default router;
