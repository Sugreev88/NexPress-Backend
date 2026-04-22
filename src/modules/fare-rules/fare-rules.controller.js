import * as fareRulesValidator from "./fare-rules.validation.js";
import * as fareRulesService from "./fare-rules.service.js";

//--handle add fare rules--//
export const handleAddFareRulesDetails = async function (req, res, next) {
  const value = await fareRulesValidator.addFareRulesValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //save fareRules details
  const updatedDetails = await fareRulesService.addFareRulesDetails(value);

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

//--handle update fare rules--//
export const handleUpdateFareRulesDetails = async function (req, res, next) {
  const value = await fareRulesValidator.updateFareRulesValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //update vehicle type details
  const updatedDetails = await fareRulesService.updateFareRulesDetails(value);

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

//--handle get fareRules details--//
export const handleGetFareRulesDetails = async function (req, res, next) {
  const queryData = req.query;

  //fetch fareRules details
  const details = await fareRulesService.fetchFareRulesDetails(queryData);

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
