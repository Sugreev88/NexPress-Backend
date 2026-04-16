import mongoose from "mongoose";

const ClinitDetailsSchema = new mongoose.Schema({
  clinicName: {
    type: String,
    trim: true,
  },
  clinicAddress: {
    type: String,
    trim: true,
  },
  consultationFee: {
    type: Number,
  },
  currency: {
    type: String,
    trim: true,
  },
});

const LicenseDetailsSchema = new mongoose.Schema({
  medicalLicense: {
    type: String,
    trim: true,
  },
  idProof: {
    type: String,
    trim: true,
  },
});

const DoctorProfileSchema = new mongoose.Schema(
  {
    clinicDetails: ClinitDetailsSchema,
    licenseDetails: LicenseDetailsSchema,
    userId: {
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true },
);

const DoctorProfileModel = mongoose.model(
  "doctor_profiles",
  DoctorProfileSchema,
);
export default DoctorProfileModel;
