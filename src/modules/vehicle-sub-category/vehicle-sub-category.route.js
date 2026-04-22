import express from "express";
const router = express.Router();

import * as vehicleSubCategoryController from "./vehicle-sub-category.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--add vehicle sub catgory details--//
router
  .route("/")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.ADMIN]),
    tryCatchHandler(
      vehicleSubCategoryController.handleAddVehicleSubCategoryDetails,
    ),
    send_Response,
  );

//--update vehicle sub catgory details--//
router
  .route("/")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.ADMIN]),
    tryCatchHandler(
      vehicleSubCategoryController.handleUpdateVehicleSubCategoryDetails,
    ),
    send_Response,
  );

//--get vehicle sub catgory details--//
router
  .route("/")
  .get(
    tryCatchHandler(
      vehicleSubCategoryController.handleGetVehicleSubCategoryDetails,
    ),
    send_Response,
  );

export default router;
