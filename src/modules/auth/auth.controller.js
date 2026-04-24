import { USER_ROLES } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import * as authValidator from "../auth/auth.validation.js";
import * as authService from "../auth/auth.service.js";
import { checkRoleExists } from "./auth.helper.js";

//--handle user registartion--//
export const handleUserRegistartion = async function (req, res, next) {
  const { role } = req.body;
  checkRoleExists(req);

  //validate incoming data
  let value;
  switch (role) {
    case USER_ROLES.CUSTOMER:
      value = await authValidator.registerUserValidator.validateAsync(
        req.body,
        {
          abortEarly: true,
        },
      );
      break;
    default:
      ThrowError(`invalid_role`);
      break;
  }

  //save user details
  const details = await authService.registerUser(value);

  //response data
  const responseData = {
    details: details,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle user login--//
export const handleUserLogin = async function (req, res, next) {
  const { role } = req.body;
  checkRoleExists(req);

  //validate incoming data
  let value;
  switch (role) {
    case USER_ROLES.CUSTOMER:
      value = await authValidator.loginUserValidator.validateAsync(req.body, {
        abortEarly: true,
      });
      break;

    case USER_ROLES.PHARMACY:
    case USER_ROLES.DOCTOR:
    case USER_ROLES.DRIVER:
      value = await authValidator.vendorloginValidator.validateAsync(req.body, {
        abortEarly: true,
      });
      break;

    case USER_ROLES.ADMIN:
      value = await authValidator.adminloginValidator.validateAsync(req.body, {
        abortEarly: true,
      });
      break;

    default:
      ThrowError(`invalid_role`);
      break;
  }
  const details = await authService.userLogin(value);

  //response data
  const responseData = {
    details: details,
    loginVia: value?.loginVia,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle login otp verification--//
export const handleLoginOtpVerification = async function (req, res, next) {
  const { token } = req.loggedInUser;
  const value = await authValidator.verifyLoginOtpValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );
  value.token = token;
  const details = await authService.verifyLoginOtp(value);

  //response data
  const responseData = {
    details: details,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success_logged_in";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle user login--//
export const handleUserLogout = async function (req, res, next) {
  const { userId } = req.loggedInUser;
  await authService.logoutUser({ userId });

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success_logged_out";
  req.data = {};
  req.count = 0;
  next();
};

//--handle fcm token update--//
export const handleFcmTokenUpdate = async function (req, res, next) {
  const { userId } = req.loggedInUser;
  const value = await authValidator.updateFcmTokenValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );
  await authService.updateFcmToken({ userId, ...value });

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = {};
  req.count = 0;
  next();
};

//--handle user registartion--//
export const handleForgotPassword = async function (req, res, next) {
  //validate incoming data
  const value = await authValidator.forgotPasswordValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //send forgot password otp
  const otpVerificationToken = await authService.forgotPassword(value);
  const responseData = {
    details: { otpVerificationToken },
    resetPasswordVia: value?.resetPasswordVia,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle reset password--//
export const handleResetPassword = async function (req, res, next) {
  const { userId } = req.loggedInUser;
  const value = await authValidator.resetPasswordValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );
  value.userId = userId;
  await authService.resetPassword(value);

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = {};
  req.count = 0;
  next();
};
