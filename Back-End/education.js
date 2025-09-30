const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// Schema
const educationSchema = new mongoose.Schema(
  {
    degree: {
      type: String,
      required: true,
    },
    institution: {
      type: String,
      required: true,
    },
    startYear: {
      type: String,
      required: true,
    },
    endYear: {
      type: String,
      default: "Present",
    },
    description: {
      type: String,
    },
    grade: {
      type: String,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Model
const Education = mongoose.model("Education", educationSchema);

// ---------------- PUBLIC ROUTES (USER) ----------------
router.get("/", (req, res) => {
  res.send("Welcome to Education page");
});

// Get all education entries (User)
router.get("/all", async (req, res) => {
  try {
    const educationList = await Education.find();
    res.json(educationList);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get by ID (User)
router.get("/:id", async (req, res) => {
  try {
    const education = await Education.findById(req.params.id);
    if (!education)
      return res.status(404).json({ error: "Education record not found" });
    res.json(education);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------- ADMIN ROUTES (CRUD) ----------------

// Create education record (Admin)
router.post("/", async (req, res) => {
  try {
    const education = new Education(req.body);
    await education.save();
    res
      .status(201)
      .json({ message: " Education record created successfully", education });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update education record (Admin)
router.put("/:id", async (req, res) => {
  try {
    const education = await Education.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!education)
      return res.status(404).json({ error: "Education record not found" });
    res.json({ message: " Education record updated successfully", education });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete education record (Admin)
router.delete("/:id", async (req, res) => {
  try {
    const education = await Education.findByIdAndDelete(req.params.id);
    if (!education)
      return res.status(404).json({ error: "Education record not found" });
    res.json({ message: " Education record deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
