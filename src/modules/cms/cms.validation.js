import Joi from "joi";

import { VALID_CMS_TYPE, VALID_USER_ROLES } from "../../constants/index.js";

//--add faq validator--//
const addFaqValidator = Joi.object({
  question: Joi.string().trim().required(),
  answer: Joi.string().trim().required(),
  role: Joi.number()
    .required()
    .valid(...VALID_USER_ROLES),
});

//--update faq validator--//
const updateFaqValidator = Joi.object({
  id: Joi.string().trim().required(),
  question: Joi.string().trim(),
  answer: Joi.string(),
  role: Joi.number().valid(...VALID_USER_ROLES),
});

//--Cms Validator--//
const cmsValidator = Joi.object({
  type: Joi.number()
    .valid(...VALID_CMS_TYPE)
    .required(),
  role: Joi.number()
    .valid(...VALID_USER_ROLES)
    .required(),
  description: Joi.string().required().trim(),
});

//--add contact us Validator--//
// const addContactUsValidator = Joi.object({
//   name: Joi.string().required().trim(),
//   topic: Joi.string().required().trim(),
//   description: Joi.string().required().trim(),
// });

// //--reply contact us Validator--//
// const replyContactUsValidator = Joi.object({
//   message: Joi.string().required().trim(),
//   id: Joi.string().required().trim(),
// });

export {
  addFaqValidator,
  updateFaqValidator,
  cmsValidator,
  // addContactUsValidator,
  // replyContactUsValidator,
};
