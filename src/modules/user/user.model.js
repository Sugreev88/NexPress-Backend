import mongoose from "mongoose";
import {
  RECORD_STATUS,
  STATUS,
  VALID_RECORD_STATUS,
  VALID_STATUS,
  VALID_USER_ROLES,
} from "../../constants/index.js";

const UserSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      trim: true,
    },
    pharmacyName: {
      type: String,
      trim: true,
    },
    country: { type: String, trim: true },
    countryCode: {
      type: String,
    },
    phone: {
      type: Number,
    },
    age: {
      type: Number,
    },
    photo: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
    state: {
      type: String,
      trim: true,
    },
    zipcode: {
      type: Number,
    },
    password: {
      type: String,
    },
    specialization: {
      type: String,
      trim: true,
    },
    experience: {
      type: Number,
    },
    otpVerificationToken: {
      type: String,
    },
    otp: {
      type: String,
    },
    role: {
      type: Number,
      enum: VALID_USER_ROLES,
      required: true,
    },
    pinpoint: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
      },
    },
    latitude: {
      type: Number,
    },
    longitude: {
      type: Number,
    },
    onlineStatus: {
      type: Number,
      enum: VALID_STATUS,
      default: STATUS.FALSE,
    },
    profileSetupStatus: {
      type: Number,
      enum: VALID_STATUS,
      default: STATUS.FALSE,
    },
    recordStatus: {
      type: Number,
      enum: VALID_RECORD_STATUS,
      default: RECORD_STATUS.ACTIVE,
    },
    fcmToken: {
      type: String,
      trim: true,
    },
    agoraUUID: {
      type: String,
      trim: true,
    },
    socketId: {
      type: String,
    },
    customUserId: {
      type: String,
      trim: true,
    },
    lastLogin: {
      type: Date,
    },
  },
  { timestamps: true },
);

UserSchema.index({ pinpoint: "2dsphere" });

//index for unique email and role
UserSchema.index(
  { email: 1, role: 1 },
  {
    unique: true,
    partialFilterExpression: {
      email: { $type: "string" },
      role: { $type: "number" },
      recordStatus: {
        $in: [RECORD_STATUS.ACTIVE, RECORD_STATUS.INACTIVE],
      },
    },
  },
);

//index for unique phone and role
UserSchema.index(
  { phone: 1, role: 1 },
  {
    unique: true,
    partialFilterExpression: {
      phone: { $type: "number" },
      role: { $type: "number" },
      recordStatus: {
        $in: [RECORD_STATUS.ACTIVE, RECORD_STATUS.INACTIVE],
      },
    },
  },
);

const UserModel = mongoose.model("users", UserSchema);
export default UserModel;
