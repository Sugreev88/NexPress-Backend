import { USER_ROLES } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import * as bankValidator from "./bank.validation.js";
import * as bankService from "./bank.service.js";

//--handle add bank details--//
export const handleAddBankDetails = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await bankValidator.addBankValidator.validateAsync(req.body, {
    abortEarly: true,
  });

  //save bank details
  value.userId = userId;
  value.role = role;
  const updatedDetails = await bankService.updateBankDetails(value);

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

//--handle get bank details--//
export const handleGetBankDetails = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;

  //fethc bank details
  const details = await bankService.fetchBankDetails({ userId });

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
