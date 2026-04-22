import Joi from "joi";
import { VALID_STATUS } from "../../constants/index.js";

//--update doctor profile validator--//
const updateDoctorProfileValidator = Joi.object({
  step: Joi.number().required().min(1).max(3),
  personalDetails: Joi.object({
    fullName: Joi.string().required().trim(),
    specialization: Joi.string().required().trim(),
    experience: Joi.number().positive(),
  }).when("step", {
    is: 1,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
  clinicDetails: Joi.object({
    clinicName: Joi.string().required().trim(),
    clinicAddress: Joi.string().required().trim(),
    consultationFee: Joi.number().positive(),
    currency: Joi.string().required().trim(),
  }).when("step", {
    is: 2,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
  licenseDetails: Joi.object({
    medicalLicense: Joi.string().required().trim(),
    idProof: Joi.string().required().trim(),
  }).when("step", {
    is: 3,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
}).required();

//--update driver profile validator--//
const updateDriverProfileValidator = Joi.object({
  step: Joi.number().required().min(1).max(3),
  personalDetails: Joi.object({
    fullName: Joi.string().required().trim(),
    country: Joi.string().required().trim(),
    countryCode: Joi.string().required().trim(),
    phone: Joi.number().required().positive().strict(),
    email: Joi.string().email().required().trim(),
    city: Joi.string().required().trim(),
    state: Joi.string().required().trim(),
    zipcode: Joi.number().required().positive().strict(),
  }).when("step", {
    is: 1,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
  professionalInfo: Joi.object({
    license: Joi.string().required().trim(),
    otherDocuments: Joi.string().required().trim(),
    experience: Joi.number().positive().required(),
    bio: Joi.string().required().trim(),
  }).when("step", {
    is: 2,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
  carInfo: Joi.object({
    carImages: Joi.array()
      .items(Joi.string().required().trim())
      .required()
      .min(1),
    vehicleCategoryId: Joi.string().required().trim(),
    vehicleSubCategoryId: Joi.string().required().trim(),
    carName: Joi.string().required().trim(),
    carNumber: Joi.string().required().trim(),
  }).when("step", {
    is: 3,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
}).required();

//--update pharmacy profile validator--//
const updatePharmacyProfileValidator = Joi.object({
  step: Joi.number().required().min(1).max(3),
  personalDetails: Joi.object({
    pharmacyName: Joi.string().required().trim(),
    fullName: Joi.string().required().trim(),
    country: Joi.string().required().trim(),
    phone: Joi.number().required().positive().strict(),
    email: Joi.string().email().required().trim(),
  }).when("step", {
    is: 1,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
  licenseDetails: Joi.object({
    license: Joi.string().required().trim(),
    gst: Joi.string().required().trim(),
  }).when("step", {
    is: 2,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
  addressDetails: Joi.object({
    shopAddress: Joi.string().required().trim(),
    city: Joi.string().required().trim(),
    zipcode: Joi.number().required().positive(),
  }).when("step", {
    is: 3,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
}).required();

//--update user online status--//
const updateUserOnlineStatusValidator = Joi.object({
  onlineStatus: Joi.number()
    .required()
    .strict()
    .valid(...VALID_STATUS),
}).required();

//--update user location--//
const updateUserLocationValidator = Joi.object({
  latitude: Joi.number().min(-90).max(90).required(),
  longitude: Joi.number().min(-180).max(180).required(),
}).required();

export {
  updateDoctorProfileValidator,
  updateDriverProfileValidator,
  updatePharmacyProfileValidator,
  updateUserOnlineStatusValidator,
  updateUserLocationValidator,
};
