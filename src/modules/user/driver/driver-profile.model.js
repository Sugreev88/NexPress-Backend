import mongoose from "mongoose";

const ProfessionalInfoSchema = new mongoose.Schema({
  license: {
    type: String,
    trim: true,
  },
  otherDocuments: {
    type: String,
    trim: true,
  },
  experience: {
    type: Number,
  },
  bio: {
    type: String,
    trim: true,
  },
});

const CarInfoSchema = new mongoose.Schema({
  carImages: [
    {
      type: String,
      trim: true,
    },
  ],
  carName: {
    type: String,
    trim: true,
  },
  carType: {
    type: String,
    trim: true,
  },
  seatingCapacity: {
    type: Number,
  },
  carNumber: {
    type: String,
    trim: true,
  },
  vehicleCategoryId: { type: mongoose.Schema.Types.ObjectId },
  vehicleSubCategoryId: { type: mongoose.Schema.Types.ObjectId },
});

const DriverProfileSchema = new mongoose.Schema(
  {
    professionalInfo: ProfessionalInfoSchema,
    carInfo: CarInfoSchema,
    userId: mongoose.Schema.Types.ObjectId,
  },
  { timestamps: true },
);

const DriverProfileModel = mongoose.model(
  "Driver_profiles",
  DriverProfileSchema,
);
export default DriverProfileModel;
