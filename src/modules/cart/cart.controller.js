import { USER_ROLES } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import * as cartValidator from "./cart.validation.js";
import * as cartService from "./cart.service.js";

//--handle add cart--//
export const handleAddcart = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await cartValidator.addcartValidator.validateAsync(req.body, {
    abortEarly: true,
  });

  //save profile details
  value.userId = userId;
  value.role = role;
  const updatedDetails = await cartService.addToCart(value);

  //response data
  const responseData = {
    details: updatedDetails,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success_add_cart";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle cart items remove--//
export const handleCartItemsRemove = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await cartValidator.addcartValidator.validateAsync(req.body, {
    abortEarly: true,
  });

  //save profile details
  value.userId = userId;
  value.role = role;
  const updatedDetails = await cartService.removeItemFromCart(value);

  //response data
  const responseData = {
    details: updatedDetails,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success_remove_cart";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle get cart summary--//
export const handleGetCartSummary = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //get cart details
  queryData.userId = userId;
  queryData.role = role;
  const details = await cartService.getCartSummary(queryData);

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
