import mongoose from "mongoose";

const PharmacyLicenseSchema = new mongoose.Schema({
  license: {
    type: String,
    trim: true,
  },
  gst: {
    type: String,
    trim: true,
  },
});

const PharmacyAddressSchema = new mongoose.Schema({
  shopAddress: {
    type: String,
    trim: true,
  },
  city: {
    type: String,
    trim: true,
  },
  zipcode: {
    type: Number,
  },
});

const PharmacyProfileSchema = new mongoose.Schema(
  {
    licenseDetails: PharmacyLicenseSchema,
    addressDetails: PharmacyAddressSchema,
    userId: {
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true },
);

const PharmacyProfileModel = mongoose.model(
  "Pharmacy_profiles",
  PharmacyProfileSchema,
);
export default PharmacyProfileModel;
