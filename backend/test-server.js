import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("✅ Server is alive");
});

app.listen(4002, () => {
  console.log("🚀 Test server running on port 4002");
});