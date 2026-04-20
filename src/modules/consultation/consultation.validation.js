import Joi from "joi";
import {
  VALID_CONSULTATION_TYPE,
  VALID_GENDER,
  VALID_STATUS,
} from "../../constants/index.js";

//--book consultation validator--//
const bookConsultationValidator = Joi.object({
  date: Joi.string().trim().required(),
  slot: Joi.object({
    from: Joi.string().required().trim(),
    to: Joi.string().required().trim(),
  }).required(),
  patientDetails: Joi.object({
    name: Joi.string().trim().required(),
    gender: Joi.string()
      .valid(...VALID_GENDER)
      .required(),
    age: Joi.number().positive().required(),
  }).required(),
  symptoms: Joi.string().trim().required(),
  doctorId: Joi.string().trim().required(),
  consultationType: Joi.number()
    .valid(...VALID_CONSULTATION_TYPE)
    .strict()
    .required(),
  reports: Joi.array().items(Joi.string().trim()),
}).required();

//--update consultation joining status--//
const updateConsultationJoiningValidator = Joi.object({
  consultationId: Joi.string().trim().required(),
  status: Joi.number()
    .strict()
    .required()
    .valid(...VALID_STATUS),
});

export { bookConsultationValidator, updateConsultationJoiningValidator };
