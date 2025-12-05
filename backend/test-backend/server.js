import express from "express";
import cors from "cors";

const app = express();

// 🔧 Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ Health Check Route
app.get("/health", (req, res) => {
  res.json({ ok: true });
});

// 📝 Test Signup Endpoint
app.post("/api/v1/user/signup", (req, res) => {
  console.log("📥 Received signup:", req.body);
  res.status(201).json({ message: "Signup successful (test server)" });
});

// 🚀 Start Server
app.listen(4002, "0.0.0.0", () => {
  console.log("✅ Test API running on http://localhost:4002");
});