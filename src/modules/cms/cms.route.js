import express from "express";
const router = express.Router();

import * as cmsController from "./cms.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  isIdExistsInReqQuery,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--update cms--//
router
  .route("/")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.ADMIN]),
    tryCatchHandler(cmsController.handleCmsUpdate),
    send_Response,
  );

//--get cms--//
router
  .route("/")
  .get(tryCatchHandler(cmsController.handleCmsDetails), send_Response);

//--add faq--//
router
  .route("/faq")
  .post(
    verifyLogintoken,
    allowedRoles([USER_ROLES.ADMIN]),
    tryCatchHandler(cmsController.handleAddFaq),
    send_Response,
  );

//--update faq details--//
router
  .route("/faq")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.ADMIN]),
    tryCatchHandler(cmsController.handleFaqUpdate),
    send_Response,
  );

//--faq listing--//
router
  .route("/faq")
  .get(tryCatchHandler(cmsController.handleFaqsListing), send_Response);

//--delete faq--//
router
  .route("/faq")
  .delete(
    verifyLogintoken,
    allowedRoles([USER_ROLES.ADMIN]),
    isIdExistsInReqQuery,
    tryCatchHandler(cmsController.handleFaqDelete),
    send_Response,
  );

//--add contact us--//
router
  .route("/contact/us")
  .post(
    verifyLogintoken,
    tryCatchHandler(cmsController.handleAddContactUs),
    send_Response,
  );

export default router;
