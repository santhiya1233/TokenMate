const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// =====================
// Middlewares
// =====================
app.use(cors());
app.use(express.json());

// =====================
// MongoDB Connect (ONLY ONCE)
// =====================
mongoose.connect("mongodb://127.0.0.1:27017/tokenmate")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// =====================
// Routes
// =====================
app.use("/api/auth", require("./routes/auth"));
app.use("/api/token", require("./routes/token"));

// =====================
// Test Route
// =====================
app.get("/", (req, res) => {
  res.send("🚀 TokenMate API is running");
});

// =====================
// PORT
// =====================
const PORT = process.env.PORT || 5000;

// =====================
// START SERVER
// =====================
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});