import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db.js";

import servicesRoute from "./routes/services.js";
import parloursRoute from "./routes/parlours.js";
import bookingsRoute from "./routes/bookings.js";
import authRoute from "./routes/auth.js";

dotenv.config();
const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

// Test route
app.get("/", (req, res) => res.json({ status: "Ajoos_Care API running" }));

// API routes
app.use("/api/services", servicesRoute);
app.use("/api/parlours", parloursRoute);
app.use("/api/bookings", bookingsRoute);
app.use("/api/auth", authRoute);

const port = process.env.PORT || 4000;
connectDB().then(() => {
  app.listen(port, () => console.log(`🚀 API listening on http://localhost:${port}`));
});