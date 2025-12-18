import express from "express";
import Booking from "../models/Booking.js";
import Parlour from "../models/Parlour.js";
import Service from "../models/Service.js";

const router = express.Router();

// POST /api/bookings
router.post("/", async (req, res) => {
  try {
    const { parlourId, serviceId, mode, date, time, finalPrice } = req.body;
    const parlour = await Parlour.findById(parlourId);
    const service = await Service.findById(serviceId);
    if (!parlour || !service) return res.status(400).json({ error: "Invalid parlour or service" });

    const booking = await Booking.create({
      parlour: parlour._id,
      service: service._id,
      mode,
      date,
      time,
      amount: finalPrice
    });
    const populated = await booking.populate("parlour").populate("service");
    res.json(populated);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to create booking" });
  }
});

// GET /api/bookings/:id
router.get("/:id", async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("parlour").populate("service");
  if (!booking) return res.status(404).json({ error: "Not found" });
  res.json(booking);
});

export default router;