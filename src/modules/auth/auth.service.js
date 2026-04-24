import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import {
  JWT_TOKEN_TYPE,
  LOGIN_TYPE,
  RECORD_STATUS,
  USER_ROLES,
} from "../../constants/index.js";
import {
  compareHashedData,
  generate_Login_JWT_Token,
  generateOtp,
  generateOtpVerificationJwtToken,
  hashData,
} from "../auth/auth.helper.js";
import { userRepository } from "../user/user.repository.js";
import { registerUserOnAgora } from "./agora.helper.js";

//--register user--//
export const registerUser = async (data) => {
  const { password, role } = data;
  let otpVerificationToken;
  switch (role) {
    case USER_ROLES.CUSTOMER:
      //hash password
      data.password = await hashData(password);

      //save user
      const userDetails = await userRepository.createUser(data);

      //register user on agora
      const userId = userDetails?._id;
      await agoraRegistartion({ userId });

      otpVerificationToken = await generateOtpVerificationToken({
        userId: userId,
      });
      break;
  }
  return otpVerificationToken;
};

//--const register user on agora--//
const agoraRegistartion = async ({ userId }) => {
  //register user on agora
  const agoraUUID = await registerUserOnAgora({
    _id: userId,
  });

  //update agora uuid
  await userRepository.updateUser({
    filter: { _id: userId },
    data: { agoraUUID },
  });
};

//--user login--//
export const userLogin = async (data) => {
  const { role, loginVia } = data;
  const loginDetails = {
    loginToken: null,
    otpVerificationToken: null,
  };
  switch (role) {
    case USER_ROLES.CUSTOMER:
      if (loginVia === LOGIN_TYPE.EMAIL) {
        loginDetails.loginToken = await loginViaEmail(data);
      } else if (loginVia === LOGIN_TYPE.PHONE) {
        loginDetails.otpVerificationToken = await loginViaPhone(data);
      }
      break;

    case USER_ROLES.ADMIN:
      loginDetails.loginToken = await adminLogin(data);
      break;

    default: // for any vendor role
      //register unregistered user
      await registerUnregisterUser(data);
      loginDetails.otpVerificationToken = await loginViaPhone(data);
      break;
  }

  return loginDetails;
};

//--admin login--//
export const adminLogin = async (data) => {
  const { password, email } = data;

  //find admin details
  const adminDetails = await userRepository.findUser({
    filter: {
      email: email,
      role: USER_ROLES.ADMIN,
    },
  });
  if (!adminDetails) ThrowError(`admin_not_exists`);

  //compare password
  const isValidPassword = await compareHashedData(
    adminDetails?.password,
    password,
  );
  if (!isValidPassword) ThrowError(`invalid_pass`);

  //generate jwt token
  const loginToken = generate_Login_JWT_Token(adminDetails?._id);
  return loginToken;
};

//--register user if not registered--//
const registerUnregisterUser = async (data) => {
  const { phone, countryCode, role } = data;
  const filter = {
    role: role,
    phone: phone,
    ...DEFAULT_FILTER,
  };
  const userExists = await userRepository.userExists({ filter });
  if (!userExists) {
    await userRepository.createUser(data);
  } else {
    return;
  }
};

//--login using phone--//
const loginViaPhone = async (data) => {
  const { phone, countryCode, role } = data;

  //fetch user detais
  const filter = {
    countryCode: countryCode,
    phone: phone,
    ...DEFAULT_FILTER,
    role: role,
  };
  const user = await userRepository.findUser({
    filter,
  });
  if (!user) ThrowError(`user_not_found`);

  const otpVerififcationToken = await generateOtpVerificationToken({
    userId: user?._id,
  });
  return otpVerififcationToken;
};

//--login using email--//
const loginViaEmail = async (data) => {
  const { email, password, role } = data;
  //compare password
  const userDetails = await fetchUserDetailsByEmail({
    email,
    role: role,
  });
  if (!userDetails) ThrowError(`invalid_email`);
  const savedPassword = userDetails?.password;
  const validPassword = await compareHashedData(savedPassword, password);
  if (!validPassword) ThrowError(`invalid_pass`);

  //generate login token
  const loginToken = generate_Login_JWT_Token(userDetails?._id);
  return loginToken;
};

//--fetch user details my email--//
const fetchUserDetailsByEmail = async ({ email, role }) => {
  const filter = {
    email: email,
    ...DEFAULT_FILTER,
    role: role,
  };
  const projection = {
    password: 1,
  };
  const options = {
    lean: true,
  };
  return await userRepository.findUser({
    filter,
    projection,
    options,
  });
};

//--save and generate otp verification token--//
const generateOtpVerificationToken = async ({ userId, tokenType }) => {
  const otpVerificationToken = generateOtpVerificationJwtToken(tokenType);
  const { otp, hashedOtp } = await generateOtp();
  const filter = { _id: userId, ...DEFAULT_FILTER };
  const dataToUpdate = {
    otpVerificationToken: otpVerificationToken,
    otp: hashedOtp,
  };

  await userRepository.updateUser({ filter, data: dataToUpdate });
  return otpVerificationToken;
};

//--verify login otp--//
export const verifyLoginOtp = async (data) => {
  const { otp, token } = data;

  //compare otp and generate login token
  const { _id } = await checkOtp({
    otpVerificationToken: token,
    otp,
  });

  //generate login token
  if (_id) {
    const loginToken = generate_Login_JWT_Token(_id);
    return { loginToken };
  } else {
    ThrowError(`otp_verification_failed`);
  }
};

//--compare otp--//
export const checkOtp = async ({ otp, otpVerificationToken }) => {
  //fetch user details
  const userDetails = await fetchUserDetailsByOtpVerificationToken({
    otpVerificationToken,
  });
  if (!userDetails) ThrowError(`invalid_otp_jwt_token`);

  //compare otp
  const savedOtp = userDetails?.otp;
  const isValidOtp = await compareHashedData(savedOtp, otp);
  if (!isValidOtp) ThrowError(`invalid_Otp`);

  return { _id: userDetails?._id };
};

//--find user details by otp verification token--//
const fetchUserDetailsByOtpVerificationToken = async ({
  otpVerificationToken,
}) => {
  const filter = {
    otpVerificationToken: otpVerificationToken,
    ...DEFAULT_FILTER,
  };
  const projection = {
    otp: 1,
  };
  const options = {
    lean: true,
  };
  return await userRepository.findUser({
    filter,
    projection,
    options,
  });
};

//--fetch user details by id--//
export const fetchUserDetailsById = async ({ _id }) => {
  const filter = {
    _id: _id,
    ...DEFAULT_FILTER,
  };
  const projection = {
    role: 1,
    recordStatus: 1,
  };
  const options = {
    lean: true,
  };
  return await userRepository.findUser({ filter, projection, options });
};

//--logout user--//
export const logoutUser = async ({ userId }) => {
  //update logout details
  const filter = { _id: userId };
  const data = {
    otp: null,
    otpVerificationToken: null,
    fcmToken: null,
  };
  return await userRepository.updateUser({ filter, data });
};

//--update fcm token--//
export const updateFcmToken = async ({ userId, fcmToken }) => {
  //update fcm token details
  const filter = { _id: userId };
  const data = {
    fcmToken,
  };
  return await userRepository.updateUser({ filter, data });
};

//--user exists--//
export const checkUserExists = async ({ userId, role }) => {
  const filter = {
    _id: userId,
    ...(role ? { role: role } : {}),
    recordStatus: RECORD_STATUS.ACTIVE,
  };
  return await userRepository.userExists({ filter });
};

//--forgot password--//
export const forgotPassword = async (data) => {
  const { role, resetPasswordVia, countryCode, phone, email } = data;

  let filter;
  if (resetPasswordVia === LOGIN_TYPE.PHONE) {
    filter = {
      role: role,
      countryCode: countryCode,
      phone: phone,
      ...DEFAULT_FILTER,
    };
  } else if (resetPasswordVia === LOGIN_TYPE.EMAIL) {
    filter = { role: role, email: email, ...DEFAULT_FILTER };
  }
  const userDetails = await userRepository.findUser({
    filter,
    projection: { _id: 1 },
  });
  if (!userDetails) ThrowError(`invalid_cred`);
  return await generateOtpVerificationToken({
    userId: userDetails?._id,
    tokenType: JWT_TOKEN_TYPE.FORGOT_PASSWORD_OTP_VERIFICATION,
  });
};

//--reset password--//
export const resetPassword = async (data) => {
  const { userId, password } = data;
  const hasedPassword = await hashData(password);

  const filter = { _id: userId };
  const dataToUpdate = { password: hasedPassword };
  return await userRepository.updateUser({ filter, data: dataToUpdate });
};
