import express from "express";
const router = express.Router();

import * as authController from "../auth/auth.controller.js";
import { tryCatchHandler } from "../../middleware/tryCatchWrapper.js";
import { send_Response } from "../../middleware/httpResponse.js";
import {
  verifyLogintoken,
  verifyOtpToken,
} from "../../middleware/authMiddleware.js";

//--register user--//
router
  .route("/register")
  .post(tryCatchHandler(authController.handleUserRegistartion), send_Response);

//--user login--//
router
  .route("/login")
  .post(tryCatchHandler(authController.handleUserLogin), send_Response);

//--user forgot password--//
router
  .route("/forgot-password")
  .post(tryCatchHandler(authController.handleForgotPassword), send_Response);

//--verify login otp--//
router
  .route("/login-otp-verify")
  .post(
    verifyOtpToken,
    tryCatchHandler(authController.handleLoginOtpVerification),
    send_Response,
  );

//--logout--//
router
  .route("/logout")
  .post(
    verifyLogintoken,
    tryCatchHandler(authController.handleUserLogout),
    send_Response,
  );

//--verify login otp--//
// router
//   .route("/login-otp-verify")
//   .post(
//     verifyOtpToken,
//     tryCatchHandler(authController.handleLoginOtpVerification),
//     send_Response,
//   );

//--update fcm token--//
router
  .route("/fcm-token")
  .patch(
    verifyLogintoken,
    tryCatchHandler(authController.handleFcmTokenUpdate),
    send_Response,
  );

//--reset password--//
router
  .route("/reset-password")
  .patch(
    verifyLogintoken,
    tryCatchHandler(authController.handleResetPassword),
    send_Response,
  );

export default router;
