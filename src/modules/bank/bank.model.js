import mongoose from "mongoose";
import { RECORD_STATUS, VALID_RECORD_STATUS } from "../../constants/index.js";

const BankSchema = new mongoose.Schema({
  accountHolderName: {
    type: String,
    trim: true,
  },
  accountNumber: {
    type: Number,
  },
  ifscCode: {
    type: String,
  },
  upiId: {
    type: String,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
});

const BankModel = mongoose.model("bank_details", BankSchema);
export default BankModel;
