import mongoose from "mongoose";
import {
  BOOKING_STATUS,
  PAYMENT_STATUS,
  VALID_BOOKING_STATUS,
  VALID_CONSULTATION_TYPE,
  VALID_GENDER,
  VALID_PAYMENT_STATUS,
  VALID_USER_ROLES,
} from "../../constants/index.js";

const PaymentDetailsSchema = new mongoose.Schema({
  paymentStatus: {
    type: Number,
    enum: VALID_PAYMENT_STATUS,
    default: PAYMENT_STATUS.PENDING,
  },
  amount: {
    type: Number,
  },
});

const PatientDetailsSchema = new mongoose.Schema({
  name: { type: String, trim: true },
  gender: { type: String, enum: VALID_GENDER },
  age: { type: Number },
});

const JoiningDetailsSchema = new mongoose.Schema({
  role: { type: Number, enum: VALID_USER_ROLES },
  joinTime: { type: Date },
  endTime: { type: Date },
});

const ConsulatationSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
    },
    slot: {
      from: Date,
      to: Date,
      bookedSlotId: mongoose.Schema.Types.ObjectId,
    },
    symptoms: {
      type: String,
    },
    consultationType: {
      type: Number,
      enum: VALID_CONSULTATION_TYPE,
    },
    bookingStatus: {
      type: Number,
      enum: VALID_BOOKING_STATUS,
      default: BOOKING_STATUS.PENDING,
    },
    reports: [
      {
        type: String,
      },
    ],
    patientDetails: PatientDetailsSchema,
    paymentDetails: PaymentDetailsSchema,
    joiningDetails: [JoiningDetailsSchema],
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    userId: {
      required: true,
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true },
);

const ConsultationModel = mongoose.model("consultations", ConsulatationSchema);
export default ConsultationModel;
