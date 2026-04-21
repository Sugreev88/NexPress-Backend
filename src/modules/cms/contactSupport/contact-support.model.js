import mongoose from "mongoose";
import {
  VALID_ROLES,
  CONTACT_SUPPORT_STATUS,
  OPEN_CONTACT_SUPPORT_STATUS,
  VALID_STATUS,
} from "../global/variables.js";
import CounterModel from "./idCounterModel.js";

const ContactSupportSchema = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    topic: {
      type: String,
    },
    description: {
      type: String,
    },
    role: {
      type: Number,
    },
    ticketId: {
      type: String,
    },
    isQueryResolved: {
      type: Number,
      enum: VALID_STATUS,
      default: 0,
    },
    messages: [
      {
        message: { type: String },
        personType: { type: Number, enum: VALID_ROLES },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    status: {
      type: Number,
      default: OPEN_CONTACT_SUPPORT_STATUS,
      enum: CONTACT_SUPPORT_STATUS,
    },
    counts: [
      {
        role: {
          type: Number,
        },
        unreadCount: { type: Number, default: 0 },
      },
    ],
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      index: 1,
    },
  },
  { timestamps: true },
);

// Pre-save hook to generate auto-incremented customBookingId
ContactSupportSchema.pre("save", async function (next) {
  if (this.isNew) {
    const counter = await CounterModel.findOneAndUpdate(
      { _id: "supportTicket" }, // this key can be anything unique
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );
    this.ticketId = `#00_${counter.seq}`;
  }
  next();
});

const ContactSupportModel = mongoose.model("contactus", ContactSupportSchema);
export default ContactSupportModel;
