import {
  BOOKING_STATUS,
  NOTIFICATION_TYPES,
  STATUS,
  USER_ROLES,
} from "../../constants/index.js";
import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { generateAgoraChannelName } from "../auth/agora.helper.js";
import {
  convertToObjectId,
  getPaginationParams,
  getStartAndEndOfDay,
} from "../auth/auth.helper.js";
import { sendPushNotification } from "../notification/notification.service.js";
import {
  checkSlotAvailability,
  updateBookedSlot,
} from "../slot/slot.service.js";
import { doctorProfileRepository } from "../user/doctor/doctor-profile.repository.js";
import { userRepository } from "../user/user.repository.js";
import { consultationRepository } from "./consultation.repository.js";
import { responseMessage } from "../../utils/response.messages.js";

//--fetch consultation specialization(specializations)--//
export const consultationCategories = async () => {
  const field = "specialization";
  const match = {
    specialization: { $exists: true, $ne: null },
    role: USER_ROLES.DOCTOR,
  };

  return await userRepository.distinctUser({
    field,
    match,
  });
};

//--fetch available doctors--//
export const fetchAvailableDoctors = async (data) => {
  const { id, search } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  //get start and end date of today
  const { startOfDay, endOfDay } = getStartAndEndOfDay();

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    ...DEFAULT_FILTER,
    role: USER_ROLES.DOCTOR,
    onlineStatus: STATUS.TRUE,
  };

  const pipeline = [
    { $match: filter },
    {
      $lookup: {
        from: "doctor_profiles",
        let: { userId: "$_id" }, // array of productIds
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$userId", "$$userId"] }, // match all products
            },
          },
          { $project: { clinicDetails: 1 } },
        ],
        as: "doctorProfileDetails",
      },
    },
    {
      $unwind: {
        path: "$doctorProfileDetails",
        preserveNullAndEmptyArrays: true,
      },
    },
    // 🔥 SEARCH STAGE
    ...(search
      ? [
          {
            $match: {
              $or: [
                {
                  fullName: {
                    $regex: search,
                    $options: "i",
                  },
                },
                {
                  specialization: {
                    $regex: search,
                    $options: "i",
                  },
                },
                {
                  "doctorProfileDetails.clinicDetails.clinicName": {
                    $regex: search,
                    $options: "i",
                  },
                },
              ],
            },
          },
        ]
      : []),
    {
      $lookup: {
        from: "slots",
        let: { userId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$userId", "$$userId"] },
                  // 👇 filter for today only
                  ...(id
                    ? []
                    : [
                        { $gte: ["$date", startOfDay] },
                        { $lt: ["$date", endOfDay] },
                      ]),
                ],
              },
            },
          },
        ],
        as: "slotDetails",
      },
    },
    {
      $addFields: {
        availableSlots: {
          $map: {
            input: "$slotDetails",
            as: "slotDoc",
            in: {
              date: "$$slotDoc.date",
              slots: {
                $filter: {
                  input: "$$slotDoc.slot",
                  as: "s",
                  cond: {
                    $and: [
                      { $eq: ["$$s.bookingStatus", 0] },

                      // 👇 include only future or ongoing slots
                      {
                        $or: [
                          { $gte: ["$$s.from", "$$NOW"] }, // future
                          {
                            $and: [
                              { $lte: ["$$s.from", "$$NOW"] }, // started
                              { $gt: ["$$s.to", "$$NOW"] }, // not ended
                            ],
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      },
    },
    {
      $match: {
        $expr: {
          $gt: [{ $size: "$availableSlots" }, 0],
        },
      },
    },
    {
      $project: {
        fullName: 1,
        experience: 1,
        specialization: 1,
        photo: 1,
        onlineStatus: 1,
        clinicDetails: "$doctorProfileDetails.clinicDetails",
        availableSlots: 1,
      },
    },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details
  const availableDoctorDetails = await userRepository.userAggregation({
    pipeline,
  });

  return id ? availableDoctorDetails[0] : availableDoctorDetails;
};

//--book consultation--//
export const bookNewConsultation = async (data) => {
  const { doctorId, userId, selectedSlot, date, couponCode } = data;

  //check slot availability
  const { slotStatus, slotDetails } = await checkSlotAvailability(data);
  if (!slotStatus) ThrowError(`slot_unavailable`);
  const availableSlotId = slotDetails?.id;

  //find consultation fee
  const consultationFee = await findConsultationFee({ doctorId });
  if (!consultationFee) {
    ThrowError(`invalid_doctor_id`);
  }

  //generate agora channel name
  const agoraChannelName = generateAgoraChannelName({ userId, doctorId });

  //add booking data
  data.agoraChannelName = agoraChannelName;
  data.doctorId = doctorId;
  data.bookedSlotId = availableSlotId;
  data.paymentDetails = { amount: consultationFee };
  const bookingData = await consultationRepository.createConsultation(data);

  //update booked slot
  await updateBookedSlot({
    availableSlotId,
    doctorId,
    userId,
    consultationId: bookingData?._id,
    isBooking: 1,
  });

  //send notification
  await sendPushNotification({
    users: [doctorId],
    title: responseMessage({
      title: `new_consultation_booking_notification_title`,
    }),
    description: responseMessage({
      title: `new_consultation_booking_notification_description`,
    }),
    notificationType: NOTIFICATION_TYPES.NEW_ORDER,
    notificationData: { consultationId: bookingData?._id },
  });

  return bookingData;
};

//--check slot availability--//
const findConsultationFee = async ({ doctorId }) => {
  const filter = { userId: doctorId };
  const projection = { clinicDetails: 1 };
  const doctorProfile = await doctorProfileRepository.findDoctorProfile({
    filter,
    projection,
  });
  return doctorProfile?.clinicDetails?.consultationFee;
};

//--update consultation joining status--//
export const updateConsultationJoiningStatus = async ({
  userId,
  role,
  status,
  consultationId,
}) => {
  const filter = {
    _id: consultationId,
    ...(role === USER_ROLES.CUSTOMER
      ? { userId: userId }
      : { doctorId: userId }),
  };

  //fetch consultation details
  const consultationDetails = await consultationRepository.findConsultation({
    filter,
  });
  if (!consultationDetails) ThrowError(`invalid_consultation_id`);
  const joiningDetails = consultationDetails?.joiningDetails;
  const joiningDetailsExists = joiningDetails.filter((e) => e.role === role);

  //dynamically set time key according to status
  let timeKey;
  if (status === STATUS.TRUE) {
    timeKey = "joinTime";
  } else {
    timeKey = "endTime";
  }

  if (joiningDetailsExists.length === 0) {
    //add joining details if not exists
    await consultationRepository.updateConsultation({
      filter,
      data: {
        $push: {
          joiningDetails: {
            role: role,
            [timeKey]: new Date(),
          },
        },
      },
    });
  } else {
    //update time if exists
    await consultationRepository.updateConsultation({
      filter: {
        _id: consultationId,
        "joiningDetails.role": role,
      },
      data: {
        $set: {
          [`joiningDetails.$.${timeKey}`]: new Date(),
        },
      },
    });
  }
};

//--fetch all appointments--//
export const fetchAppointments = async (data) => {
  const { role } = data;
  let appointments;
  switch (role) {
    case USER_ROLES.CUSTOMER:
      appointments = await fetchCustomerAppointments(data);
      break;
    case USER_ROLES.DOCTOR:
      appointments = await fetchDoctorAppointments(data);
      break;
  }
  return { appointments };
};

//--fetch customer appointments--//
export const fetchCustomerAppointments = async (data) => {
  const { id, userId, bookingStatus } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    ...(bookingStatus ? { bookingStatus: Number(bookingStatus) } : {}),
    userId: userId,
  };
  const pipeline = [
    { $match: filter },
    {
      $lookup: {
        from: "users",
        let: { userId: "$doctorId" },
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$_id", "$$userId"] },
            },
          },
          {
            $project: {
              fullName: 1,
              specialization: 1,
              experience: 1,
              photo: 1,
            },
          },
        ],
        as: "doctorDetails",
      },
    },
    {
      $unwind: {
        path: "$doctorDetails",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        timeDiff: {
          $abs: {
            $subtract: ["$slot.from", new Date()],
          },
        },
      },
    },
    {
      $sort: {
        timeDiff: 1, // ✅ closest to now first
      },
    },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details and count
  const details = await consultationRepository.consultationAggregation({
    pipeline,
  });

  return id ? details[0] : details;
};

//--fetch doctor appointments--//
export const fetchDoctorAppointments = async (data) => {
  const { id, userId, bookingStatus } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    ...(bookingStatus ? { bookingStatus: Number(bookingStatus) } : {}),
    doctorId: userId,
  };
  const pipeline = [
    { $match: filter },
    {
      $lookup: {
        from: "users",
        let: { userId: "$userId" },
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$_id", "$$userId"] },
            },
          },
          {
            $project: {
              fullName: 1,
              photo: 1,
              age: 1,
              customUserId: 1,
            },
          },
        ],
        as: "patientDetails",
      },
    },
    {
      $unwind: {
        path: "$patientDetails",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        timeDiff: {
          $abs: {
            $subtract: ["$slot.from", new Date()],
          },
        },
      },
    },
    {
      $sort: {
        timeDiff: 1, // ✅ closest to now first
      },
    },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details and count
  const details = await consultationRepository.consultationAggregation({
    pipeline,
  });

  return id ? details[0] : details;
};

//--cancel consultation--//
export const cancelConsultation = async (data) => {
  const { id, role, userId } = data;
  const consultationId = id;

  //fetch consultation details
  const consultationDetails = await consultationRepository.findConsultation({
    filter: {
      _id: consultationId,
      ...(role === USER_ROLES.CUSTOMER
        ? { userId: userId }
        : { doctorId: userId }),
    },
  });
  if (!consultationDetails) ThrowError(`invalid_consultation_id`);
  const previousBookingStatus = consultationDetails?.bookingStatus;
  const bookedSlotId = consultationDetails?.slot?.bookedSlotId;
  const doctorId = consultationDetails?.doctorId;
  const customerId = consultationDetails?.userId;

  //check booking already cancelled or not
  if (previousBookingStatus === BOOKING_STATUS.CANCEL) {
    ThrowError(`booking_already_cancelled`);
  }

  //completed booking cant be cancelled
  if (previousBookingStatus === BOOKING_STATUS.COMPLETED) {
    ThrowError(`completed_booking_cant_cancel`);
  }

  //remove booked slot
  await updateBookedSlot({
    availableSlotId: bookedSlotId,
    doctorId,
    userId: customerId,
    consultationId: consultationId,
    isBooking: 0,
  });

  //update booking status
  await consultationRepository.updateConsultation({
    filter: { _id: consultationId },
    data: {
      bookingStatus: BOOKING_STATUS.CANCEL,
    },
  });

  //send notification
  await sendCancelBookingNotification({ userId: customerId, consultationId });
  return;
};

//--send cancel booking notification--//
const sendCancelBookingNotification = async ({ userId, consultationId }) => {
  //send notification
  await sendPushNotification({
    users: [userId],
    title: responseMessage({
      title: `consultation_cancel_notification_title`,
    }),
    description: responseMessage({
      title: `consultation_cancel_notification_description`,
    }),
    notificationType: NOTIFICATION_TYPES.ORDER_STATUS_UPDATE,
    notificationData: { consultationId: consultationId },
  });
  return;
};

//--add presctiption--//
export const addPrescription = async (data) => {
  const { consultationId } = data;
};
