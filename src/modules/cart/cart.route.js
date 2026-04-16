import express from "express";
const router = express.Router();

import * as CartController from "./Cart.controller.js";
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
    tryCatchHandler(CartController.handleAddcart),
    send_Response,
  );

//--remove cart items--//
router
  .route("/remove-items")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(CartController.handleCartItemsRemove),
    send_Response,
  );

//--get cart summary--//
router
  .route("/summary")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(CartController.handleGetCartSummary),
    send_Response,
  );

export default router;
