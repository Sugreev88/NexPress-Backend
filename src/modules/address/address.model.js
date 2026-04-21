import mongoose from "mongoose";
import {
  RECORD_STATUS,
  VALID_ADDRESS_TYPE,
  VALID_RECORD_STATUS,
} from "../../constants/index.js";

const AddressSchema = new mongoose.Schema({
  addressLineOne: {
    type: String,
    trim: true,
  },
  appartment: {
    type: String,
    trim: true,
  },
  pincode: {
    type: Number,
  },
  addresstype: {
    type: Number,
    enum: VALID_ADDRESS_TYPE,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  recordStatus: {
    type: Number,
    enum: VALID_RECORD_STATUS,
    default: RECORD_STATUS.ACTIVE,
  },
});

const AddressModel = mongoose.model("address", AddressSchema);
export default AddressModel;
