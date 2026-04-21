import * as ConsultationService from "./consultation.service.js";
import * as consultationValidator from "./consultation.validation.js";

//--handle get consultation categories--//
export const handleGetConsultationCategories = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;

  //get consultation categories
  const details = await ConsultationService.consultationCategories();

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

//--handle get available doctors--//
export const handleGetAvailableDoctors = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //get available doctors
  const details = await ConsultationService.fetchAvailableDoctors(queryData);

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

//--handle new consultation booking--//
export const handleNewConsultationBooking = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value =
    await consultationValidator.bookConsultationValidator.validateAsync(
      req.body,
      {
        abortEarly: true,
      },
    );

  //book consultation
  value.userId = userId;
  value.role = role;
  const details = await ConsultationService.bookNewConsultation(value);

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

//--update consultation joining status--//
export const handleConsultationJoiningStatus = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value =
    await consultationValidator.updateConsultationJoiningValidator.validateAsync(
      req.body,
      {
        abortEarly: true,
      },
    );

  //update joining status
  value.userId = userId;
  value.role = role;
  await ConsultationService.updateConsultationJoiningStatus(value);

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = {};
  req.count = 0;
  next();
};

//--get appointments--//
export const handleGetAppointments = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //fetch appointments
  queryData.userId = userId;
  queryData.role = role;
  const { appointments } =
    await ConsultationService.fetchAppointments(queryData);

  const responseData = {
    details: appointments,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = responseData;
  req.count = 0;
  next();
};

//--cancel consultation--//
export const handleConsultationCancellation = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const queryData = req.query;

  //fetch appointments
  queryData.userId = userId;
  queryData.role = role;
  await ConsultationService.cancelConsultation(queryData);

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success_cancel_booking";
  req.data = {};
  req.count = 0;
  next();
};
