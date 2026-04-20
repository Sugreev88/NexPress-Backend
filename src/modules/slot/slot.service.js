import { STATUS } from "../../constants/index.js";
import { DEFAULT_PROJECTION } from "../../db/db.defaults.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { generateSlots, getNextSameWeekdays } from "./slot.helper.js";
import { slotRepository } from "./slot.repository.js";

//--update slots--//
export const updateSlots = async (data) => {
  const { breakPeriod, slotDuration, syncedStatus, shift } = data;

  //generate slots
  const slotDetails = generateSlots(data);

  //update slot details
  for (const slot of slotDetails) {
    const date = slot?.date;
    const filter = { date: date };
    const options = { upsert: true };
    await slotRepository.updateSlot({ filter, data: slot, options });
  }
  return;
};

//--check slot availability--//
export const checkSlotAvailability = async ({ date, slot, doctorId }) => {
  const { from, to } = slot;
  const filter = {
    date: date,
    userId: doctorId,
  };
  const slotDetails = await slotRepository.findSlot({ filter });
  const slots = slotDetails?.slot?.filter((s) => {
    return (
      new Date(s.from).getTime() === new Date(from).getTime() &&
      new Date(s.to).getTime() === new Date(to).getTime() &&
      s.bookingStatus === STATUS.FALSE
    );
  });
  if (slots.length > 0) {
    return {
      slotDetails: slots[0],
      slotStatus: true,
    };
  } else {
    return {
      slotDetails: {},
      slotStatus: false,
    };
  }
};

//--update booked slots --//
export const updateBookedSlot = async ({
  availableSlotId,
  doctorId,
  isBooking,
  userId,
  consultationId,
}) => {
  const filter = { userId: doctorId, "slot._id": availableSlotId };
  let dataToUpdate;

  if (isBooking) {
    dataToUpdate = {
      $set: {
        "slot.$.bookingStatus": 1,
        "slot.$.bookedBy": userId,
        "slot.$.consultationId": consultationId,
      },
    };
  } else {
    dataToUpdate = {
      $set: {
        "slot.$.bookingStatus": 0,
        "slot.$.bookedBy": null,
        "slot.$.consultationId": null,
      },
    };
  }
  return await slotRepository.updateSlot({ filter, data: dataToUpdate });
};
