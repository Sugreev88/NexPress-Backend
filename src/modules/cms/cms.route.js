import express from "express";
const router = express.Router();

import * as cmsController from "./cms.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  allowedRoles,
  verifyLogintoken,
} from "../../middleware/authMiddleware.js";
import { USER_ROLES } from "../../constants/index.js";

//--update cms--//
router
  .route("/")
  .put(
    verifyLogintoken,
    allowedRoles([USER_ROLES.CUSTOMER, USER_ROLES.ADMIN]),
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
    allowedRoles([USER_ROLES.CUSTOMER, USER_ROLES.ADMIN]),
    tryCatchHandler(cmsController.handleAddFaq),
    send_Response,
  );

// //--update faq details--//
// router
//   .route("/faq")
//   .put(
//     verifyLogintoken,
//     verifyAdminProfile,
//     tryCatchHandler(cmsController.handleFaqUpdate),
//     send_Response,
//   );

//--faq listing--//
router
  .route("/faq")
  .get(tryCatchHandler(cmsController.handleFaqsListing), send_Response);

// //--delete faq--//
// router
//   .route("/faq")
//   .delete(
//     verifyLogintoken,
//     verifyAdminProfile,
//     isIdExistsInReqQuery,
//     tryCatchHandler(cmsController.handleFaqDelete),
//     send_Response,
//   );

// //--add contact us--//
// router
//   .route("/contact/us")
//   .post(
//     verifyLogintoken,
//     tryCatchHandler(cmsController.handleAddContactUs),
//     send_Response,
//   );

// //--get contact us--//
// router
//   .route("/contact/us")
//   .get(
//     verifyLogintoken,
//     tryCatchHandler(cmsController.handleContactUsDetails),
//     send_Response,
//   );

// //--get user contact us--//
// router
//   .route("/user/contact/us")
//   .get(
//     verifyLogintoken,
//     tryCatchHandler(cmsController.handleUserContactUsDetails),
//     send_Response,
//   );

// //--reply contact us--//
// router
//   .route("/reply/contact/us")
//   .put(
//     verifyLogintoken,
//     tryCatchHandler(cmsController.handleReplyContactUs),
//     send_Response,
//   );

// //--contact support topics--//
// router
//   .route("/contact/us/topics")
//   .get(
//     tryCatchHandler(cmsController.handleGetContactSupportTopics),
//     send_Response,
//   );

// //--close contact support ticket--//
// router
//   .route("/user/close/contact/us")
//   .put(
//     verifyLogintoken,
//     isIdExistsInReqQuery,
//     tryCatchHandler(cmsController.handleCloseContactSupportTicket),
//     send_Response,
//   );

// //--close contact support ticket--//
// router
//   .route("/user/mark/resolved")
//   .put(
//     verifyLogintoken,
//     isIdExistsInReqQuery,
//     tryCatchHandler(cmsController.handleMarkSupportTicketQueryAsResolved),
//     send_Response,
//   );

export default router;
