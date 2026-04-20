import { USER_ROLES } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import * as NotificationService from "./notification.service.js";
import { updateNotificationSettingValidator } from "./notification.validation.js";

//--handle get notifications--//
export const handleGetNotifications = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //place order
  queryData.userId = userId;
  queryData.role = role;
  const details = await NotificationService.fetchNotifications(queryData);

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

//--handle update notification settings--//
export const handleUpdateNotificationSettings = async function (
  req,
  res,
  next,
) {
  const { userId, role } = req.loggedInUser;
  const value = await updateNotificationSettingValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //update notification settings
  value.userId = userId;
  value.role = role;
  const details = await NotificationService.updateNotificationSettings(value);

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

//--handle get notification settings--//
export const handleGetNotificationSettings = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;

  //get notification settings
  const details = await NotificationService.getNotificationSettings({
    userId,
  });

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
