import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";

import userRoutes from "./routes/user.routes.js";
import promtRoutes from "./routes/promt.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4002;
const MONGO_URL = process.env.MONGO_URI;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/DeepLensAi", promtRoutes); // ✅ Base route

mongoose.connect(MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((error) => console.error("❌ MongoDB connection error:", error));

app.get("/", (req, res) => {
  res.send("✅ DeepLensAi server is alive");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 API running on http://localhost:${PORT}`);
});