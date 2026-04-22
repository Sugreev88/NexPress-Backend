import mongoose from "mongoose";
import CounterModel from "../../seq/seq.model.js";
import { VALID_USER_ROLES } from "../../../constants/index.js";

const ContactSupportSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
    },
    role: {
      type: Number,
      enum: VALID_USER_ROLES,
    },
    ticketId: {
      type: String,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      index: 1,
    },
  },
  { timestamps: true },
);

// Pre-save hook to generate auto-incremented ticket id
ContactSupportSchema.pre("save", async function () {
  if (this.isNew) {
    const counter = await CounterModel.findOneAndUpdate(
      { _id: "supportTicket" }, // this key can be anything unique
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );
    this.ticketId = `#TKT_${counter.seq}`;
  }
});

const ContactSupportModel = mongoose.model("contactus", ContactSupportSchema);
export default ContactSupportModel;
