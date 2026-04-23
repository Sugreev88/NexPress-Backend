import Joi from "joi";
import {
  LOGIN_TYPE,
  USER_ROLES,
  VALID_LOGIN_TYPE,
  VALID_USER_ROLES,
} from "../../constants/index.js";

//--admin login validator--//
const adminloginValidator = Joi.object({
  email: Joi.string().email().trim().required(),
  password: Joi.string().trim().required(),
  role: Joi.number()
    .valid(...VALID_USER_ROLES)
    .required(),
});

//--register user validator--//
const registerUserValidator = Joi.object({
  fullName: Joi.string().required().trim(),
  country: Joi.string().required().trim(),
  countryCode: Joi.string().required().trim(),
  phone: Joi.number().required().positive().strict(),
  password: Joi.string().required().trim(),
  role: Joi.number()
    .strict()
    .required()
    .valid(...VALID_USER_ROLES)
    .invalid(USER_ROLES.ADMIN),
  email: Joi.string().email().required().trim(),
  password: Joi.string().required().trim(),
}).required();

//--login user validator--//
const loginUserValidator = Joi.object({
  loginVia: Joi.number()
    .strict()
    .required()
    .valid(...VALID_LOGIN_TYPE),
  email: Joi.string().email().trim().when("loginVia", {
    is: LOGIN_TYPE.EMAIL,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  password: Joi.string().trim().when("loginVia", {
    is: LOGIN_TYPE.EMAIL,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  countryCode: Joi.string().trim().when("loginVia", {
    is: LOGIN_TYPE.PHONE,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  country: Joi.string().trim().when("loginVia", {
    is: LOGIN_TYPE.PHONE,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  phone: Joi.number().strict().positive().when("loginVia", {
    is: LOGIN_TYPE.PHONE,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  role: Joi.number()
    .strict()
    .required()
    .valid(...VALID_USER_ROLES)
    .invalid(USER_ROLES.ADMIN),
}).required();

//--vendor login validator--//
const vendorloginValidator = Joi.object({
  loginVia: Joi.number()
    .strict()
    .valid(...VALID_LOGIN_TYPE),
  countryCode: Joi.string().trim().required(),
  country: Joi.string().trim().required(),
  phone: Joi.number().strict().positive().required(),
  role: Joi.number()
    .strict()
    .required()
    .valid(...VALID_USER_ROLES)
    .invalid(USER_ROLES.ADMIN),
}).required();

//--admin login validator--//
const adminLoginValidator = Joi.object({
  email: Joi.string().email().required().trim(),
  password: Joi.string().required().trim(),
}).required();

//--user login validator--//
const userLoginValidator = Joi.object({
  email: Joi.string().email().required().trim(),
  password: Joi.string().required().trim(),
  role: Joi.number()
    .strict()
    .required()
    .valid(...VALID_USER_ROLES)
    .invalid(USER_ROLES.ADMIN),
}).required();

//--verify login otp validator--//
const verifyLoginOtpValidator = Joi.object({
  otp: Joi.number().required().strict().max(99999999),
});

//--forgot password otp verification validator--//
const forgotPasswordOtpVerificationValidator = Joi.object({
  otp: Joi.number().required().strict().max(99999999),
  password: Joi.string().required().trim(),
});

//--update fcm token validator--//
const updateFcmTokenValidator = Joi.object({
  fcmToken: Joi.string().required().trim(),
}).required();

//--forgot password validator--//
const forgotPasswordValidator = Joi.object({
  resetPasswordVia: Joi.number()
    .strict()
    .required()
    .valid(...VALID_LOGIN_TYPE),
  email: Joi.string().email().trim().when("resetPasswordVia", {
    is: LOGIN_TYPE.EMAIL,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  countryCode: Joi.string().trim().when("resetPasswordVia", {
    is: LOGIN_TYPE.PHONE,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  country: Joi.string().trim().when("resetPasswordVia", {
    is: LOGIN_TYPE.PHONE,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  phone: Joi.number().strict().positive().when("resetPasswordVia", {
    is: LOGIN_TYPE.PHONE,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  role: Joi.number()
    .strict()
    .required()
    .valid(...VALID_USER_ROLES)
    .invalid(USER_ROLES.ADMIN),
}).required();

//--update fcm token validator--//
const resetPasswordValidator = Joi.object({
  password: Joi.string().required().trim(),
}).required();

export {
  adminLoginValidator,
  verifyLoginOtpValidator,
  forgotPasswordValidator,
  forgotPasswordOtpVerificationValidator,
  userLoginValidator,
  updateFcmTokenValidator,
  registerUserValidator,
  loginUserValidator,
  vendorloginValidator,
  adminloginValidator,
  resetPasswordValidator,
};
