import {
  BOOKING_STATUS,
  PRESCRIPTION_SHARE_STATUS,
} from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { consultationRepository } from "../consultation/consultation.repository.js";
import { uploadFileAndGetPdfUrl } from "../storage/storage.service.js";
import { generatePrescriptionPDFBuffer } from "./prescription.helper.js";
import { prescriptionRepository } from "./prescription.repository.js";

//--create prescription--//
export const createPrescription = async (data) => {
  const { consultationId, shareStatus, userId } = data;

  //check consultation details
  const consultationDetails = await consultationRepository.findConsultation({
    filter: {
      _id: consultationId,
      bookingStatus: {
        $in: [BOOKING_STATUS.PENDING, BOOKING_STATUS.COMPLETED],
      },
    },
  });
  if (!consultationDetails) ThrowError(`invalid_consultation_id`);

  //cannot edit if prescription is share with client
  const prescriptionDetails = await prescriptionRepository.findPrescription({
    filter: { consultationId: consultationId, doctorId: userId },
    projection: { shareStatus: 1 },
  });
  const previousShareStatus = prescriptionDetails?.shareStatus;
  if (previousShareStatus === PRESCRIPTION_SHARE_STATUS.SHARE_WITH_PATIENT)
    ThrowError(`cant_edit_shared_prescription`);

  data.doctorId = consultationDetails?.doctorId;
  data.customerId = consultationDetails?.userId;
  const addedPrescriptionDetails =
    await prescriptionRepository.findAndUpdatePrescription({
      filter: { consultationId: consultationId, doctorId: userId },
      data: data,
      options: { upsert: true, new: true },
    });

  //generate prescription pdf if share with patient
  if (shareStatus === PRESCRIPTION_SHARE_STATUS.SHARE_WITH_PATIENT) {
    await generatePrescriptionPdf(addedPrescriptionDetails);
  }
  return;
};

//--generate prescription pdf--//
const generatePrescriptionPdf = async (data) => {
  const { _id, consultationId } = data;

  //generate prescription pdf
  const pdfBuffer = await generatePrescriptionPDFBuffer(data);
  const prescriptionPdfUrl = await uploadFileAndGetPdfUrl({
    buffer: pdfBuffer,
    fileName: consultationId.toString(),
    folder: "prescription",
  });

  //update prescription url
  await prescriptionRepository.updatePrescription({
    filter: { _id: _id },
    data: { prescriptionFile: prescriptionPdfUrl },
  });
  return;
};

//--get prescription history for doctor--//
export const getPrescriptionHistory = async (data) => {
  const { id, userId } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    doctorId: userId,
  };

  const pipeline = [
    { $match: filter },
    {
      $lookup: {
        from: "users",
        let: { userId: "$customerId" },
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$_id", "$$userId"] },
            },
          },
          { $project: { fullName: 1, photo: 1 } },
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
        medicineCount: {
          $size: { $ifNull: ["$medicines", []] }, // safe handling
        },
      },
    },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details
  const prescriptionDetails =
    await prescriptionRepository.prescriptionAggregation({
      pipeline,
    });

  return id ? prescriptionDetails[0] : prescriptionDetails;
};
