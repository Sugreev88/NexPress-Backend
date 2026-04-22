import Joi from "joi";

// reusable pinpoint schema
const pinpointSchema = Joi.object({
  latitude: Joi.number().min(-90).max(90).required(),
  longitude: Joi.number().min(-180).max(180).required(),
});

// reusable location schema
const locationSchema = Joi.object({
  location: Joi.string().trim().min(3).required(),
  pinpoint: pinpointSchema.required(),
});

//--add trip validator--//
const addTripValidator = Joi.object({
  accountHolderName: Joi.string().required().trim(),
  accountNumber: Joi.number().required().strict(),
  ifscCode: Joi.string().required().trim(),
  upiId: Joi.string().required().trim(),
}).required();

//--calculate trip validator--//
const calculateTripFareValidator = Joi.object({
  subCategoryId: Joi.string().required().trim(),
  pickupLocation: locationSchema.required(),
  dropOffLocation: locationSchema.required(),
}).required();

export { addTripValidator, calculateTripFareValidator };
