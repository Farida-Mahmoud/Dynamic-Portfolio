const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// Schema
   const projectsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    repo: {
      type: String,
      required: true,
    },
    live_Demo: {
      type: String,
    },
    languages: {
      type: [String], 
      default: [],
    },
    image: {
      type: String, 
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);


// Model
const Project = mongoose.model("Project", projectsSchema);

// Routes
router.get("/", (req, res) => {
  res.send("Welcome to projects page");
});

router.post("/", async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res
      .status(201)
      .json({ message: " Project created successfully", project });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/all", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json({ message: " Project updated successfully", project });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json({ message: " Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
