import { USER_ROLES } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import * as OrderValidator from "./order.validation.js";
import * as OrderService from "./order.service.js";

//--handle palce order--//
export const handlePlaceOrder = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await OrderValidator.placeOrderValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //place order
  value.userId = userId;
  value.role = role;
  const updatedDetails = await OrderService.placeOrder(value);

  //response data
  const responseData = {
    details: updatedDetails,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success_place_order";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle palce order--//
export const handleGetOrders = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //place order
  queryData.userId = userId;
  queryData.role = role;
  const details = await OrderService.fetchOrders(queryData);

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

//--handle order status update--//
export const handleOrderStatusUpdate = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await OrderValidator.orderStatusUpdateValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //place order
  value.userId = userId;
  value.role = role;
  await OrderService.updateOrderStatus(value);

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success_update_order_status";
  req.data = {};
  req.count = 0;
  next();
};
