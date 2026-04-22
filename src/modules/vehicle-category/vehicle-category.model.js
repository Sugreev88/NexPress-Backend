import mongoose from "mongoose";
import { RECORD_STATUS, VALID_RECORD_STATUS } from "../../constants/index.js";

const VehicleCategorySchema = new mongoose.Schema({
  categoryName: {
    type: String,
    trim: true,
  },
  recordStatus: {
    type: Number,
    enum: VALID_RECORD_STATUS,
    default: RECORD_STATUS.ACTIVE,
  },
});

//index for unique email and role
VehicleCategorySchema.index(
  { categoryName: 1 },
  {
    unique: true,
    partialFilterExpression: {
      categoryName: { $type: "string" },
      recordStatus: {
        $in: [RECORD_STATUS.ACTIVE, RECORD_STATUS.INACTIVE],
      },
    },
  },
);

const VehicleCategoryModel = mongoose.model(
  "vehicle_categories",
  VehicleCategorySchema,
);
export default VehicleCategoryModel;
