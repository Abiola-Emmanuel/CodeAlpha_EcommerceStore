
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
    required: true
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  amount: {
    type: Number,
    required: true,
    min: 0
  },

  paymentMethod: {
    type: String,
    enum: ["card", "bank_transfer", "cash"],
    required: true
  },

  status: {
    type: String,
    enum: ["pending", "successful", "failed", "refunded"],
    default: "pending"
  },

  transactionReference: {
    type: String,
    unique: true,
    sparse: true
  }

}, { timestamps: true });

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
