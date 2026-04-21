import mongoose from "mongoose";
import { USER_ROLES, VALID_CMS_TYPE } from "../../constants/index.js";

const CmsSchema = new mongoose.Schema(
  {
    type: {
      type: Number,
      enum: VALID_CMS_TYPE,
    },
    role: {
      type: Number,
      enum: USER_ROLES,
    },
    description: {
      type: String,
    },
  },
  { timestamps: true },
);

const CmsModel = mongoose.model("cms", CmsSchema);
export default CmsModel;
