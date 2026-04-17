import Joi from "joi";

//--add bank validator--//
const addBankValidator = Joi.object({
  accountHolderName: Joi.string().required().trim(),
  accountNumber: Joi.number().required().strict(),
  ifscCode: Joi.string().required().trim(),
  upiId: Joi.string().required().trim(),
}).required();

export { addBankValidator };
