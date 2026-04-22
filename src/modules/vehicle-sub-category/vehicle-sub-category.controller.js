import * as vehicleSubCategoryValidator from "./vehicle-sub-category.validation.js";
import * as vehicleSubCategoryService from "./vehicle-sub-category.service.js";

//--handle add vehicle Sub Category details--//
export const handleAddVehicleSubCategoryDetails = async function (
  req,
  res,
  next,
) {
  const value =
    await vehicleSubCategoryValidator.addVehicleSubCategoryValidator.validateAsync(
      req.body,
      {
        abortEarly: true,
      },
    );

  //save vehicleSubCategory details
  const updatedDetails =
    await vehicleSubCategoryService.addVehicleSubCategoryDetails(value);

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
export const handleUpdateVehicleSubCategoryDetails = async function (
  req,
  res,
  next,
) {
  const value =
    await vehicleSubCategoryValidator.updateVehicleSubCategoryValidator.validateAsync(
      req.body,
      {
        abortEarly: true,
      },
    );

  //update vehicle type details
  const updatedDetails =
    await vehicleSubCategoryService.updateVehicleSubCategoryDetails(value);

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

//--handle get vehicleSubCategory details--//
export const handleGetVehicleSubCategoryDetails = async function (
  req,
  res,
  next,
) {
  const queryData = req.query;

  //fetch vehicleSubCategory details
  const details =
    await vehicleSubCategoryService.fetchVehicleSubCategoryDetails(queryData);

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
