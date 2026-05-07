// models/Token.js
const mongoose = require("mongoose");

const tokenSchema = new mongoose.Schema(
  {
    place: { type: String, required: true },
    tokenNumber: { type: Number, required: true },
    status: { type: String, default: "Waiting" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Token", tokenSchema);
