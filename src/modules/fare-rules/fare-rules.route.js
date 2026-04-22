import express from "express";
const router = express.Router();

import * as fareRulesController from "./fare-rules.controller.js";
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
    tryCatchHandler(fareRulesController.handleAddFareRulesDetails),
    send_Response,
  );

//--update vehicle sub catgory details--//
router
  .route("/")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.ADMIN]),
    tryCatchHandler(fareRulesController.handleUpdateFareRulesDetails),
    send_Response,
  );

//--get vehicle sub catgory details--//
router
  .route("/")
  .get(
    tryCatchHandler(fareRulesController.handleGetFareRulesDetails),
    send_Response,
  );

export default router;
