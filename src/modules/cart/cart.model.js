import mongoose from "mongoose";

const CartSchema = new mongoose.Schema(
  {
    products: [
      {
        productId: mongoose.Schema.Types.ObjectId,
        quantity: Number,
      },
    ],
    addressId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
  },
  { timestamps: true },
);

const CartModel = mongoose.model("carts", CartSchema);
export default CartModel;
