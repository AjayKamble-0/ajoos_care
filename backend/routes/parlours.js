import express from "express";
import Parlour from "../models/Parlour.js";
import Service from "../models/Service.js";

const router = express.Router();

// GET /api/parlours?city=Hyderabad&service=<id>&mode=HOME|PARLOUR
router.get("/", async (req, res) => {
  const { city, service } = req.query;
  const q = {};
  if (city) q.city = new RegExp(`^${city}$`, "i");

  let parlours = await Parlour.find(q).lean();
  if (service) {
    // filter only parlours offering the service
    parlours = parlours.filter(p => p.services.some(s => s._id?.toString() === service));
  }
  res.json(parlours);
});

export default router;