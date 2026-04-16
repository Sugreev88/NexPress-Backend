import express from "express";
const router = express.Router();

import * as OrderController from "./order.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--place order--//
router
  .route("/")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER]),
    tryCatchHandler(OrderController.handlePlaceOrder),
    send_Response,
  );

//--get orders--//
router
  .route("/")
  .get(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER, USER_ROLES.PHARMACY]),
    tryCatchHandler(OrderController.handleGetOrders),
    send_Response,
  );

//--update order status--//
router
  .route("/status")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.PHARMACY]),
    tryCatchHandler(OrderController.handleOrderStatusUpdate),
    send_Response,
  );

export default router;
