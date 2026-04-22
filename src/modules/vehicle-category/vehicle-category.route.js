import express from "express";
const router = express.Router();

import * as vehicleCategoryController from "./vehicle-category.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--add vehicle catgory details--//
router
  .route("/")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.ADMIN]),
    tryCatchHandler(vehicleCategoryController.handleAddVehicleCategoryDetails),
    send_Response,
  );

//--update vehicle catgory details--//
router
  .route("/")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.ADMIN]),
    tryCatchHandler(
      vehicleCategoryController.handleUpdateVehicleCategoryDetails,
    ),
    send_Response,
  );

//--get vehicle catgory details--//
router
  .route("/")
  .get(
    tryCatchHandler(vehicleCategoryController.handleGetVehicleCategoryDetails),
    send_Response,
  );

export default router;
