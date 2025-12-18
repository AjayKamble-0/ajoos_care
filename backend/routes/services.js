import express from "express";
import Service from "../models/Service.js";

const router = express.Router();

// GET /api/services
router.get("/", async (req, res) => {
  const services = await Service.find().sort({ name: 1 });
  // normalize for frontend (name + price)
  const normalized = services.map(s => ({
    _id: s._id.toString(),
    name: s.name,
    price: s.basePrice
  }));
  res.json(normalized);
});

export default router;