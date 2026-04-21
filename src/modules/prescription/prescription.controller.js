import * as ConsultationService from "./prescription.service.js";
import * as consultationValidator from "./prescription.validation.js";

//--handle create prescription--//
export const handleCreatePrescription = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value =
    await consultationValidator.createPrescriptionValidator.validateAsync(
      req.body,
      {
        abortEarly: true,
      },
    );

  //book consultation
  value.userId = userId;
  value.role = role;
  const details = await ConsultationService.createPrescription(value);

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

//--handle get prescription history--//
export const handleGetPrescriptionHistory = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //book consultation
  queryData.userId = userId;
  queryData.role = role;
  const details = await ConsultationService.getPrescriptionHistory(queryData);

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
