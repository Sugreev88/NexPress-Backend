import mongoose from "mongoose";
import {
  VALID_USER_ROLES,
  VALID_RECORD_STATUS,
  RECORD_STATUS,
} from "../../../constants/index.js";

const FaqSchema = new mongoose.Schema(
  {
    question: {
      type: String,
    },
    answer: {
      type: String,
    },
    role: {
      type: Number,
      enum: VALID_USER_ROLES,
    },
    recordStatus: {
      type: Number,
      enum: VALID_RECORD_STATUS,
      default: RECORD_STATUS.ACTIVE,
    },
  },
  { timestamps: true },
);

const FaqModel = mongoose.model("faqs", FaqSchema);
export default FaqModel;
