import mongoose from "mongoose";
import { VALID_PRESCRIPTION_SHARE_STATUS } from "../../constants/index.js";
import CounterModel from "../seq/seq.model.js";

//medicine schema
const MedicineSchema = new mongoose.Schema({
  name: { type: String, trim: true },
  dosage: { type: String, trim: true },
  duration: { type: String, trim: true },
  timing: { type: String, trim: true },
  notes: { type: String, trim: true },
});

//test schema
const TestSchema = new mongoose.Schema({
  name: { type: String, trim: true },
  notes: { type: String, trim: true },
});

const PrescriptionSchema = new mongoose.Schema(
  {
    diagnosis: {
      type: String,
      trim: true,
    },
    observations: { type: String, trim: true },
    medicines: [MedicineSchema],
    tests: [TestSchema],
    additionalNotes: { type: String, trim: true },
    uploadedFile: [{ type: String, trim: true }],
    prescriptionFile: { type: String, trim: true },
    shareStatus: {
      type: Number,
      enum: VALID_PRESCRIPTION_SHARE_STATUS,
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    customPrescriptionId: {
      type: String,
      trim: true,
    },
    consultationId: {
      required: true,
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true },
);

// Pre-save hook to generate auto-incremented customPrescriptionId
PrescriptionSchema.pre("findOneAndUpdate", async function () {
  const update = this.getUpdate();

  const counter = await CounterModel.findOneAndUpdate(
    { _id: "prescription" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );

  if (update.$set) {
    update.$set.customPrescriptionId = `PX-${counter.seq}`;
  } else {
    update.customPrescriptionId = `PX-${counter.seq}`;
  }

  this.setUpdate(update);
});

const PrescriptionModel = mongoose.model("prescriptions", PrescriptionSchema);
export default PrescriptionModel;
