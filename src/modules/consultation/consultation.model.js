import mongoose from "mongoose";

const ConsulatationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    userId: {
      required: true,
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true },
);

const ConsultationModel = mongoose.model("consultations", ConsulatationSchema);
export default ConsultationModel;
