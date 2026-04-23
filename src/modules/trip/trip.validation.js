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
  fareDetails: Joi.object({
    fare: Joi.number().required().strict().positive(),
    distance: Joi.number().required().strict().positive(),
    tripDuration: Joi.number().required().strict().positive(),
  }),
  subCategoryId: Joi.string().required().trim(),
  pickupLocation: locationSchema.required(),
  dropOffLocation: locationSchema.required(),
}).required();

//--calculate trip validator--//
const calculateTripFareValidator = Joi.object({
  subCategoryId: Joi.string().required().trim(),
  pickupLocation: locationSchema.required(),
  dropOffLocation: locationSchema.required(),
}).required();

//--accept trip request validator--//
const acceptTripRequestValidator = Joi.object({
  tripId: Joi.string().required().trim(),
}).required();

export {
  addTripValidator,
  calculateTripFareValidator,
  acceptTripRequestValidator,
};
