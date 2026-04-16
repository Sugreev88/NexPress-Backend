import mongoose from "mongoose";
import {
  ORDER_STATUS,
  PAYMENT_STATUS,
  VALID_DELIVERY_OPTIONS,
  VALID_ORDER_STATUS,
  VALID_PAYMENT_STATUS,
} from "../../constants/index.js";
import CounterModel from "../seq/seq.model.js";

const OrderSchema = new mongoose.Schema(
  {
    products: [
      {
        productId: mongoose.Schema.Types.ObjectId,
        quantity: Number,
        amount: Number,
      },
    ],
    addressId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    billingSummary: {
      type: Map,
    },
    deliveryOption: {
      type: Number,
      enum: VALID_DELIVERY_OPTIONS,
    },
    customOrderId: {
      type: String,
    },
    orderDeliveredAt: {
      type: Date,
    },
    orderStatus: {
      type: Number,
      enum: VALID_ORDER_STATUS,
      default: ORDER_STATUS.PENDING,
    },
    paymentStatus: {
      type: Number,
      enum: VALID_PAYMENT_STATUS,
      default: PAYMENT_STATUS.PENDING,
    },
  },
  { timestamps: true },
);

// Pre-save hook to generate auto-incremented customOrderId
OrderSchema.pre("save", async function () {
  if (this.isNew) {
    const counter = await CounterModel.findOneAndUpdate(
      { _id: "order" }, // this key can be anything unique
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );
    this.customOrderId = `ORD-${counter.seq}`;
  }
});

const OrderModel = mongoose.model("orders", OrderSchema);
export default OrderModel;
