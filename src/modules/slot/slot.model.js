import mongoose from "mongoose";
import { STATUS, VALID_STATUS } from "../../constants/index.js";

const SlotSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      unique: true,
    },
    shift: {
      from: Date,
      to: Date,
    },
    breakPeriod: [
      {
        from: Date,
        to: Date,
      },
    ],
    slotDuration: {
      type: Number,
    },
    slot: [
      {
        from: Date,
        to: Date,
        bookingStatus: {
          type: Number,
          enum: VALID_STATUS,
          default: STATUS.FALSE,
        },
        bookedBy: mongoose.Schema.Types.ObjectId,
        consultationId: mongoose.Schema.Types.ObjectId,
      },
    ],
    userId: {
      required: true,
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true },
);

const SlotModel = mongoose.model("slots", SlotSchema);
export default SlotModel;
