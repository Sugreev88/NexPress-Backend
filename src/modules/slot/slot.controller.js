import { USER_ROLES } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import * as SlotService from "./slot.service.js";
import { addSlotValidator } from "./slot.validation.js";

//--handle update slots--//
export const handleUpdateSlots = async function (req, res, next) {
  const { userId, role } = req.loggedInUser;
  const value = await addSlotValidator.validateAsync(req.body, {
    abortEarly: true,
  });

  //update slot settings
  value.userId = userId;
  value.role = role;
  await SlotService.updateSlots(value);

  req.httpStatus = 200;
  req.statusCode = 1;
  req.message = "success_update_slot_details";
  req.data = {};
  req.count = 0;
  next();
};
