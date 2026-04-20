import express from "express";
const router = express.Router();

import * as slotController from "./slot.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--update slots--//
router
  .route("/")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.DOCTOR]),
    tryCatchHandler(slotController.handleUpdateSlots),
    send_Response,
  );

export default router;
