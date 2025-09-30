const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// Schema
const aboutSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true } 
}, { timestamps: true, versionKey: false });

const About = mongoose.model("About", aboutSchema);

// Get all abouts
router.get("/all", async (req, res) => {
  try {
    const data = await About.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add about
router.post("/", async (req, res) => {
  try {
    const about = new About(req.body);
    await about.save();
    res.status(201).json(about);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update about
router.put("/:id", async (req, res) => {
  try {
    const updated = await About.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete about
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await About.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
