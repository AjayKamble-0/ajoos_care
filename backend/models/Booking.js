import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  parlour: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Parlour",
    required: true
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true
  },
  mode: {
    type: String,
    enum: ["HOME", "PARLOUR", "ONLINE"],
    uppercase: true,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ["CONFIRMED", "CANCELLED"],
    default: "CONFIRMED"
  }
}, { timestamps: true });

export default mongoose.model("Booking", BookingSchema);
