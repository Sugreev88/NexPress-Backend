import { STATUS } from "../../constants/index.js";

//--generate slots--//
export const generateSlotTimeRange = ({
  date,
  shift,
  breakPeriod = [],
  slotDuration, // in minutes
}) => {
  const slots = [];

  const shiftStart = new Date(shift.from);
  const shiftEnd = new Date(shift.to);

  let current = new Date(shiftStart);

  // normalize break periods
  const breaks = breakPeriod.map((b) => ({
    from: new Date(b.from),
    to: new Date(b.to),
  }));

  while (current < shiftEnd) {
    const slotStart = new Date(current);
    const slotEnd = new Date(current.getTime() + slotDuration * 60000);

    // stop if slot exceeds shift
    if (slotEnd > shiftEnd) break;

    // check overlap with break periods
    const isInBreak = breaks.some((b) => slotStart < b.to && slotEnd > b.from);

    if (!isInBreak) {
      slots.push({
        from: slotStart,
        to: slotEnd,
      });
    }

    current = slotEnd;
  }

  return slots;
};

//--get next week days--//
export const getNextSameWeekdays = (dates = []) => {
  const result = [];

  dates.forEach((date) => {
    const dateString = date?.date;
    const baseDate = new Date(dateString);

    // get next 2 same weekdays
    for (let i = 1; i <= 2; i++) {
      const nextDate = new Date(baseDate);

      // add 7 days * i (same weekday)
      nextDate.setDate(baseDate.getDate() + 7 * i);

      result.push(nextDate);
    }
  });

  return result;
};

export const generateSlots = (data) => {
  const { dates, breakPeriod, slotDuration, syncedStatus, shift, userId } =
    data;

  let slotDetails = [];
  for (const date of dates) {
    const { from, to } = date;
    const shift = { from, to };
    const slotDate = date?.date;

    //generate next same week day if synced
    let upcomingDays = [];
    if (syncedStatus === STATUS.TRUE) {
      upcomingDays = getNextSameWeekdays([date]);
    }

    //generate slots
    const slots = generateSlotTimeRange({
      date: slotDate,
      shift,
      breakPeriod,
      slotDuration,
    });

    if (upcomingDays.length > 0) {
      upcomingDays.forEach((day) => {
        slotDetails.push({
          date: day,
          shift: shift,
          slot: slots,
          breakPeriod: breakPeriod,
          slotDuration: slotDuration,
          userId: userId,
        });
      });
    }

    slotDetails.push({
      date: slotDate,
      shift: shift,
      slot: slots,
      breakPeriod: breakPeriod,
      slotDuration: slotDuration,
      userId: userId,
    });
  }
  return slotDetails;
};
