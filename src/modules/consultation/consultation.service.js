import { response } from "express";
import {
  NOTIFICATION_TYPES,
  STATUS,
  USER_ROLES,
} from "../../constants/index.js";
import { DEFAULT_FILTER, DEFAULT_PROJECTION } from "../../db/db.defaults.js";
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
  const { id, userId, search } = data;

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
  const filter = { _id: consultationId };

  const consultationDetails = await consultationRepository.findConsultation({
    filter,
  });
  console.log(consultationDetails);

  if (status) {
    const joiningDetails = consultationDetails?.joiningDetails;
    const joiningDetailsExists = joiningDetails.filter((e) => {
      e.role === role;
    });
    const dataToUpdate = {
      $push: {
        joiningDetails: {
          role: role,
          joinTime: new Date(),
        },
      },
    };
    if (joiningDetailsExists.length === 0) {
      await consultationRepository.updateConsultation({
        filter,
        data: {
          $push: {
            joiningDetails: {
              role: role,
              joinTime: new Date(),
            },
          },
        },
      });
    } else {
      const result = await consultationRepository.updateConsultation({
        filter: {
          _id: consultationId,
          "joiningDetails.role": role,
        },
        data: {
          $set: {
            "joiningDetails.$.joinTime": joinTime,
          },
        },
      });
    }
  } else {
  }
  // const dataToUpdate = {
  //   role: role,
  //   joinTime: new Date(),
  // };
  // return await consultationRepository.updateConsultation({
  //   filter,
  //   data: dataToUpdate,
  // });
};
