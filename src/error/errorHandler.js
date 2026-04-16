import mongoose from "mongoose";
import axios from "axios";
import Joi from "joi";

import ValidationError from "./validationError.js";
import { globalErrorHandler } from "../middleware/globalErrorHandler.js";
import { responseMessage } from "../utils/response.messages.js";

//--global error handler function--//
const errorHandler = async function (error, req, res, next) {
  //error object for global error handler
  let errorObject = {
    httpStatus: 400,
    data: {},
    status: 0,
    count: 0,
    message: error.message,
  };

  if (error instanceof mongoose.Error.ValidationError) {
    next(new ValidationError(error.message));
    return;
  } else if (error.code == 11000) {
    const duplicateField = Object.keys(error.keyValue)[0];
    const duplicateFieldKey = camelCaseToText(duplicateField);
    const message = responseMessage({
      title: "already_exists",
      key: duplicateFieldKey,
    });
    errorObject.message = message;
  } else if (error instanceof axios.AxiosError) {
    errorObject.httpStatus = error.status;
    errorObject.message = "axios_error";
    errorObject.data = error.response.data;
  } else if (error instanceof Joi.ValidationError) {
    const errorMessage = error.details[0].message
      .replace(/^"|"$/g, "")
      .replace(/\"/g, "");
    errorObject.message = errorMessage;
  } else if (error.message.includes("wrong final block length")) {
    errorObject.message = "Invalid_final_block_length";
  } else if (error.message === "jwt expired") {
    errorObject.message = errorObject.message;
  } else {
    next(error);
    return;
  }
  await globalErrorHandler(errorObject, req, res, next);
};

//--throw error function--//
const ThrowError = function (error, httpStatus, errorData, count, status) {
  throw new ValidationError(error, httpStatus, errorData, count, status);
};

//--convert camel case to text--//
export const camelCaseToText = (str) => {
  const words = str.replace(/([A-Z])/g, " $1").split(" ");
  return words
    .map((word, index) =>
      index === 0
        ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        : word.toLowerCase(),
    )
    .join(" ");
};

export { errorHandler, ThrowError };
