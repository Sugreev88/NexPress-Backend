import mongoose from "mongoose";
import { RECORD_STATUS, VALID_RECORD_STATUS } from "../../constants/index.js";

const VehicleSubCategorySchema = new mongoose.Schema({
  subCategoryName: {
    type: String,
    trim: true,
  },
  seatingCapacity: {
    type: Number,
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  recordStatus: {
    type: Number,
    enum: VALID_RECORD_STATUS,
    default: RECORD_STATUS.ACTIVE,
  },
});

//index for unique email and role
VehicleSubCategorySchema.index(
  { subCategoryName: 1 },
  {
    unique: true,
    partialFilterExpression: {
      subCategoryName: { $type: "string" },
      recordStatus: {
        $in: [RECORD_STATUS.ACTIVE, RECORD_STATUS.INACTIVE],
      },
    },
  },
);

const VehicleSubCategoryModel = mongoose.model(
  "vehicle_sub_categories",
  VehicleSubCategorySchema,
);
export default VehicleSubCategoryModel;
