import * as addressValidator from "./address.validation.js";
import * as addressService from "./address.service.js";

//--handle add address--//
export const handleAddAddress = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await addressValidator.addAddressValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //save profile details
  value.userId = userId;
  value.role = role;
  const updatedDetails = await addressService.addAddress(value);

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

//--handle get added addresss--//
export const handleGetAddedAddress = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //save profile details
  queryData.userId = userId;
  queryData.role = role;
  const details = await addressService.fetchAddresss(queryData);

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

//--handle address update--//
export const handleAddressUpdate = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await addressValidator.updateAddressValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //save profile details
  value.userId = userId;
  value.role = role;
  const updatedDetails = await addressService.updateAddresss(value);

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
