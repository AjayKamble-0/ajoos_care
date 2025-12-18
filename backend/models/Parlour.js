import mongoose from "mongoose";

const ParlourSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, index: true },
  address: String,
  services: [
    {
      _id: { type: mongoose.Schema.Types.ObjectId, ref: "Service" },
      name: String,
      price: Number
    }
  ],
  geo: {
    lat: Number,
    lng: Number
  }
}, { timestamps: true });

export default mongoose.model("Parlour", ParlourSchema);