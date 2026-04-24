import * as tripValidator from "./trip.validation.js";
import * as tripService from "./trip.service.js";

//--handle add trip details--//
export const handleAddTripDetails = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await tripValidator.addTripValidator.validateAsync(req.body, {
    abortEarly: true,
  });

  //save trip details
  value.userId = userId;
  value.role = role;
  const updatedDetails = await tripService.addTripDetails(value);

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

//--handle get trip details--//
export const handleGetTripDetails = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;

  //fethc trip details
  const details = await tripService.fetchTripDetails({ userId });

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

//--handle get trip fare--//
export const handleGetTripFare = async function (req, res, next) {
  const value = await tripValidator.calculateTripFareValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //fetch trip fare
  const details = await tripService.getTripFare(value);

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

//--handle accept trip request--//
export const handleAcceptTripRequest = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;

  const value = await tripValidator.acceptTripRequestValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //accept trip request
  value.userId = userId;
  value.role = role;
  const details = await tripService.acceptTripRequest(value);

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
