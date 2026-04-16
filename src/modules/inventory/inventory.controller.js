import { USER_ROLES } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import * as inventoryValidator from "./inventory.validation.js";
import * as inventoryService from "./inventory.service.js";

//--handle add medicine--//
export const handleAddMedicine = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await inventoryValidator.addMedicineValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //save profile details
  value.userId = userId;
  value.role = role;
  const updatedDetails = await inventoryService.addMedicine(value);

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

//--handle get added medicines--//
export const handleGetAddedMedicine = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //save profile details
  queryData.userId = userId;
  queryData.role = role;
  const details = await inventoryService.fetchMedicines(queryData);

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

//--handle medicine update--//
export const handleMedicineUpdate = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await inventoryValidator.updateMedicineValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //save profile details
  value.userId = userId;
  value.role = role;
  const updatedDetails = await inventoryService.updateMedicines(value);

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
