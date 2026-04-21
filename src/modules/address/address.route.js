import express from "express";
const router = express.Router();

import * as addressController from "./address.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--add address--//
router
  .route("/")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(addressController.handleAddAddress),
    send_Response,
  );

//--add address--//
router
  .route("/")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(addressController.handleGetAddedAddress),
    send_Response,
  );

//--update address--//
router
  .route("/")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(addressController.handleAddressUpdate),
    send_Response,
  );

export default router;
