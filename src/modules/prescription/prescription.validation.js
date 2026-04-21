import Joi from "joi";
import { VALID_PRESCRIPTION_SHARE_STATUS } from "../../constants/index.js";

// Medicine Schema
const medicineSchema = Joi.object({
  name: Joi.string().trim().required(),
  dosage: Joi.string().trim().required(),
  duration: Joi.string().trim().required(),
  timing: Joi.string().trim().required(),
  notes: Joi.string().trim().allow(""),
});

// Test Schema
const testSchema = Joi.object({
  name: Joi.string().trim().required(),
  notes: Joi.string().trim().allow(""),
});

const createPrescriptionValidator = Joi.object({
  consultationId: Joi.string().trim().required(),
  diagnosis: Joi.string().trim().required(),
  observations: Joi.string().trim().required(),
  medicines: Joi.array().items(medicineSchema),
  tests: Joi.array().items(testSchema),
  additionalNotes: Joi.string().trim().allow(""),
  uploadedFile: Joi.array().items(Joi.string().trim()),
  shareStatus: Joi.number()
    .valid(...VALID_PRESCRIPTION_SHARE_STATUS)
    .required(),
});

export { createPrescriptionValidator };
