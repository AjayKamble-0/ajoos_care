import mongoose from "mongoose";

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  basePrice: { type: Number, required: true },
  category: { type: String, index: true } // Hair, Skin, Spa, etc.
}, { timestamps: true });

export default mongoose.model("Service", ServiceSchema);