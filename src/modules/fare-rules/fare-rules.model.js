import mongoose from "mongoose";
import { RECORD_STATUS, VALID_RECORD_STATUS } from "../../constants/index.js";

const FareRulesSchema = new mongoose.Schema({
  subCategoryId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  perKmFare: {
    type: Number,
  },
  baseFare: {
    type: Number,
  },
  weatherBasedSurge: {
    type: Number,
  },
  trafficSurgePerMin: {
    type: Number,
  },
  recordStatus: {
    type: Number,
    enum: VALID_RECORD_STATUS,
    default: RECORD_STATUS.ACTIVE,
  },
});

//index for unique email and role
FareRulesSchema.index(
  { subCategoryId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      subCategoryId: { $type: "objectId" },
      recordStatus: {
        $in: [RECORD_STATUS.ACTIVE, RECORD_STATUS.INACTIVE],
      },
    },
  },
);

const FareRulesModel = mongoose.model("fare_rules", FareRulesSchema);
export default FareRulesModel;
