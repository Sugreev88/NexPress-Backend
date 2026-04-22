import mongoose from "mongoose";
import { VALID_RIDE_TYPE } from "../../constants/index.js";

const pickupLocationSchema = new mongoose.Schema({
  location: { type: String, trim: true },
  pinpoint: { latitude: Number, longitude: Number },
});

const dropOffLocationSchema = new mongoose.Schema({
  location: { type: String, trim: true },
  pinpoint: { latitude: Number, longitude: Number },
});

const TripSchema = new mongoose.Schema({
  pickupLocation: pickupLocationSchema,
  dropOffLocation: dropOffLocationSchema,
  seatCount: {
    type: Number,
  },
  rideType: {
    type: Number,
    enum: VALID_RIDE_TYPE,
  },
  rideScheduledAt: {
    type: Date,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
});

const TripModel = mongoose.model("trips", TripSchema);
export default TripModel;
