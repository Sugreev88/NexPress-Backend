import express from "express";
const router = express.Router();

import * as inventoryController from "./inventory.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--add medicine--//
router
  .route("/medicine")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(inventoryController.handleAddMedicine),
    send_Response,
  );

//--add medicine--//
router
  .route("/medicine")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(inventoryController.handleGetAddedMedicine),
    send_Response,
  );

//--update medicine--//
router
  .route("/medicine")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(inventoryController.handleMedicineUpdate),
    send_Response,
  );

export default router;
