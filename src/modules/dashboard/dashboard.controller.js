import * as dashboardService from "./dashboard.service.js";

//--handle palce order--//
export const handleGetHomePage = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //fetch home page details
  queryData.userId = userId;
  queryData.role = role;
  const updatedDetails = await dashboardService.fetchHomePageDetails(queryData);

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

//--get earning dashboard--//
export const handleGetEarningDashboard = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //fetch home page details
  queryData.userId = userId;
  queryData.role = role;
  const details = await dashboardService.getEarningDashboard(queryData);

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
