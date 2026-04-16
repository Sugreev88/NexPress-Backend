import mongoose from "mongoose";
import { RECORD_STATUS, VALID_RECORD_STATUS } from "../../constants/index.js";

const InventorySchema = new mongoose.Schema({
  medicineName: {
    type: String,
    trim: true,
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  mrp: {
    type: Number,
  },
  discountedPrice: {
    type: Number,
  },
  quantity: {
    type: Number,
  },
  expiryDate: {
    type: Date,
  },
  images: [
    {
      type: String,
    },
  ],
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

const InventoryModel = mongoose.model("inventories", InventorySchema);
export default InventoryModel;
