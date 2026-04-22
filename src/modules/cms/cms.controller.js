import * as cmsValidation from "./cms.validation.js";
import * as cmsService from "./cms.service.js";

//--handle cms update--//
export const handleCmsUpdate = async function (req, res, next) {
  const value = await cmsValidation.cmsValidator.validateAsync(req.body, {
    abortEarly: true,
  });

  //update cms details
  const updatedDetails = await cmsService.updateCmsDetails(value);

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

//--handle cms details--//
export const handleCmsDetails = async function (req, res, next) {
  //get cms details
  const cmsDetails = await cmsService.getCmsDetails(req.query);

  //response data
  const responseData = {
    details: cmsDetails || {},
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle add faq--//
export const handleAddFaq = async function (req, res, next) {
  const value = await cmsValidation.addFaqValidator.validateAsync(req.body, {
    abortEarly: true,
  });

  //updated details
  const updatedDetails = await cmsService.addNewFaq(value);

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

//--handle faq update--//
export const handleFaqUpdate = async function (req, res, next) {
  const value = await cmsValidation.updateFaqValidator.validateAsync(req.body, {
    abortEarly: true,
  });

  //updated details
  const updatedDetails = await cmsService.updateFaqDetails(value);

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

//--handle faqs listing--//
export const handleFaqsListing = async function (req, res, next) {
  const { id } = req.query;
  //fetch faq details
  const { faqsData, count } = await cmsService.getFaqs(req.query);

  //response data
  const responseData = {
    details: id ? faqsData[0] || {} : faqsData || [],
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = responseData;
  req.count = count || 0;
  next();
};

//--handle faq delete--//
export const handleFaqDelete = async function (req, res, next) {
  //update details
  const updatedDetails = await cmsService.deleteFaqDetails(req.query);

  //response data
  const responseData = {
    details: updatedDetails,
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success_deleted";
  req.data = responseData;
  req.count = 0;
  next();
};

//--handle add contact us details--//
export const handleAddContactUs = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await cmsValidation.addContactUsValidator.validateAsync(
    req.body,
    {
      abortEarly: true,
    },
  );

  //add contact us details
  value.userId = userId;
  value.role = role;
  const addedDetails = await cmsService.addContactusDetails(value);

  //response data
  const responseData = {
    details: addedDetails || {},
  };

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success";
  req.data = responseData;
  req.count = 0;
  next();
};
