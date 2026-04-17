import express from "express";
const router = express.Router();

import * as cartController from "./cart.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--add cart--//
router
  .route("/")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(cartController.handleAddcart),
    send_Response,
  );

//--remove cart items--//
router
  .route("/remove-items")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(cartController.handleCartItemsRemove),
    send_Response,
  );

//--get cart summary--//
router
  .route("/summary")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(cartController.handleGetCartSummary),
    send_Response,
  );

export default router;
