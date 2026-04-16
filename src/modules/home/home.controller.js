import * as homeService from "./home.service.js";

//--handle palce order--//
export const handleGetHomePage = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //place order
  queryData.userId = userId;
  queryData.role = role;
  const updatedDetails = await homeService.fetchHomePageDetails(queryData);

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
