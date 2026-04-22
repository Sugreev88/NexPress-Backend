import * as vehicleCategoryValidator from "./vehicle-category.validation.js";
import * as vehicleCategoryService from "./vehicle-category.service.js";

//--handle add vehicleCategory details--//
export const handleAddVehicleCategoryDetails = async function (req, res, next) {
  const value =
    await vehicleCategoryValidator.addVehicleCategoryValidator.validateAsync(
      req.body,
      {
        abortEarly: true,
      },
    );

  //save vehicleCategory details
  const updatedDetails =
    await vehicleCategoryService.addVehicleCategoryDetails(value);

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

//--handle update vehicle type details--//
export const handleUpdateVehicleCategoryDetails = async function (
  req,
  res,
  next,
) {
  const value =
    await vehicleCategoryValidator.updateVehicleCategoryValidator.validateAsync(
      req.body,
      {
        abortEarly: true,
      },
    );

  //update vehicle type details
  const updatedDetails =
    await vehicleCategoryService.updateVehicleCategoryDetails(value);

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

//--handle get vehicleCategory details--//
export const handleGetVehicleCategoryDetails = async function (req, res, next) {
  const queryData = req.query;

  //fetch vehicleCategory details
  const details =
    await vehicleCategoryService.fetchVehicleCategoryDetails(queryData);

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
