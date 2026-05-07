const express = require("express");
const router = express.Router();
const Token = require("../models/Token");

// ✅ CREATE TOKEN
router.post("/generate", async (req, res) => {
  try {
    const { place } = req.body;
    const tokenNumber = Number(req.body.tokenNumber);

    if (!place || !tokenNumber) {
      return res.status(400).json({ message: "Missing data" });
    }

    // 🔥 prevent duplicate token
    const existing = await Token.findOne({ tokenNumber });
    if (existing) {
      return res.status(400).json({ message: "Token already exists" });
    }

    const token = new Token({
      place,
      tokenNumber
    });

    await token.save();

    res.status(201).json({
      message: "Token saved successfully",
      token
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


// 🔥 CHECK TOKEN STATUS
router.post("/status", async (req, res) => {
  try {
    const tokenNumber = Number(req.body.tokenNumber);

    if (!tokenNumber) {
      return res.status(400).json({ message: "Token number required" });
    }

    const token = await Token.findOne({ tokenNumber });

    if (!token) {
      return res.status(404).json({ message: "Token not found" });
    }

    // 👉 demo current serving
    const currentServing = 50;

    let status = "";

    if (tokenNumber < currentServing) {
      status = "Completed";
    } else if (tokenNumber === currentServing) {
      status = "Now Serving";
    } else {
      status = "Waiting";
    }

    res.json({
      tokenNumber,
      place: token.place,   // 🔥 added
      status,
      currentServing
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;