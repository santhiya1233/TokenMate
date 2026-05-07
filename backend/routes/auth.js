const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// =====================
// REGISTER
// =====================
router.post("/register", async (req, res) => {
  try {
    const { name, mobile, password } = req.body;

    console.log("REGISTER BODY:", req.body);

    if (!name || !mobile || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ mobile });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      mobile,
      password: hashedPassword
    });

    await newUser.save();

    console.log("✅ USER SAVED:", mobile);

    return res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    console.log("REGISTER ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
});


// =====================
// LOGIN (FIXED SAFE VERSION)
// =====================
router.post("/login", async (req, res) => {
  try {
    const { mobile, password } = req.body;

    console.log("LOGIN BODY:", req.body);

    if (!mobile || !password) {
      return res.status(400).json({ message: "Mobile and password required" });
    }

    const user = await User.findOne({ mobile });

    if (!user) {
      console.log("❌ USER NOT FOUND IN DB:", mobile);
      return res.status(404).json({ message: "User not found" });
    }

    // safety check (IMPORTANT FIX)
    if (!user.password) {
      return res.status(500).json({ message: "User data corrupted" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        mobile: user.mobile
      }
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;