import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./db.js";
import Parlour from "./models/Parlour.js";
import Service from "./models/Service.js";

dotenv.config();

async function run() {
  await connectDB();

  await Service.deleteMany({});
  await Parlour.deleteMany({});

  const services = await Service.insertMany([
    { name: "Haircut", basePrice: 500, category: "Hair" },
    { name: "Facial", basePrice: 1200, category: "Skin" },
    { name: "Spa", basePrice: 2000, category: "Spa" },
    { name: "Manicure", basePrice: 800, category: "Nails" }
  ]);

  const mapSvc = (name) => {
    const s = services.find(x => x.name === name);
    return { _id: s._id, name: s.name, price: s.basePrice };
  };

  await Parlour.insertMany([
    {
      name: "Glow & Go Salon",
      city: "Hyderabad",
      address: "Kukatpally, Hyderabad",
      services: [mapSvc("Haircut"), mapSvc("Facial"), mapSvc("Manicure")],
      geo: { lat: 17.493, lng: 78.399 }
    },
    {
      name: "Silk Spa & Beauty",
      city: "Hyderabad",
      address: "Banjara Hills, Hyderabad",
      services: [mapSvc("Spa"), mapSvc("Facial"), mapSvc("Haircut")],
      geo: { lat: 17.414, lng: 78.448 }
    },
    {
      name: "Elegant Parlour",
      city: "Mumbai",
      address: "Andheri West, Mumbai",
      services: [mapSvc("Haircut"), mapSvc("Manicure")],
      geo: { lat: 19.119, lng: 72.846 }
    }
  ]);

  console.log("✅ Seeded services and parlours");
  await mongoose.disconnect();
}

run().catch(e => {
  console.error(e);
  process.exit(1);
});