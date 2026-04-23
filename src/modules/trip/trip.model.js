import mongoose from "mongoose";
import {
  TRIP_STATUS,
  VALID_RIDE_TYPE,
  VALID_TRIP_STATUS,
} from "../../constants/index.js";

//trip status logs schema
const TripStatusLogsSchema = new mongoose.Schema({
  tripStatus: { type: Number, enum: VALID_TRIP_STATUS },
  timestamp: { type: Date, default: Date.now },
});

//pickup location schema
const pickupLocationSchema = new mongoose.Schema({
  location: { type: String, trim: true },
  pinpoint: { latitude: Number, longitude: Number },
});

//drop off location schema
const dropOffLocationSchema = new mongoose.Schema({
  location: { type: String, trim: true },
  pinpoint: { latitude: Number, longitude: Number },
});

// initial trip details schema
const InitialTripDetailsSchema = new mongoose.Schema({
  fare: { type: Number },
  distance: { type: Number },
  tripDuration: { type: Number },
});

const TripSchema = new mongoose.Schema(
  {
    pickupLocation: pickupLocationSchema,
    dropOffLocation: dropOffLocationSchema,
    initialTripDetails: InitialTripDetailsSchema,
    tripStatusLogs: [TripStatusLogsSchema],
    seatCount: {
      type: Number,
    },
    rideType: {
      type: Number,
      enum: VALID_RIDE_TYPE,
    },
    tripStatus: {
      type: Number,
      enum: VALID_TRIP_STATUS,
      default: TRIP_STATUS.PENDING,
    },
    rideScheduledAt: {
      type: Date,
    },
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
  },
  { timestamps: true },
);

const TripModel = mongoose.model("trips", TripSchema);
export default TripModel;
