import { USER_ROLES } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import * as NotificationService from "./notification.service.js";

//--handle palce order--//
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
