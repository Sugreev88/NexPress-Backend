import { USER_ROLES } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import * as userValidator from "../user/user.validation.js";
import * as userService from "../user/user.service.js";

//--handle user registartion--//
export const handleUserProfileRegistartion = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;

  //validate incoming data
  let value;
  switch (role) {
    case USER_ROLES.DOCTOR:
      value = await userValidator.updateDoctorProfileValidator.validateAsync(
        req.body,
        {
          abortEarly: true,
        },
      );
      break;
    case USER_ROLES.DRIVER:
      value = await userValidator.updateDriverProfileValidator.validateAsync(
        req.body,
        {
          abortEarly: true,
        },
      );
      break;
    case USER_ROLES.PHARMACY:
      value = await userValidator.updatePharmacyProfileValidator.validateAsync(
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

  //save profile details
  value.userId = userId;
  value.role = role;
  const updatedDetails = await userService.updateProfile(value);

  //response data
  const responseData = {
    details: updatedDetails,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle user online status--//
export const handleUserOnlineStatus = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  //validate incoming data
  const value =
    await userValidator.updateUserOnlineStatusValidator.validateAsync(
      req.body,
      {
        abortEarly: true,
      },
    );

  //update online status
  value.userId = userId;
  value.role = role;
  await userService.updateUserOnlineStatus(value);

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = {};
  req.count = 0;
  next();
};

//--handle user location--//
export const handleUserLocation = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  //validate incoming data
  const value = await userValidator.updateUserLocationValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //update online status
  value.userId = userId;
  value.role = role;
  await userService.updateUserLocation(value);

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = {};
  req.count = 0;
  next();
};
