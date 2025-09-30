const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
// Schema
const homeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String },
  description: { type: String, required: true },
  image: { type: String },
  links: {
    github: { type: String, trim: true },
    linkedin: { type: String, trim: true },
    cv: { type: String, trim: true },
  },
});
// Model
const Home = mongoose.model("Home", homeSchema);

// ---------------- PUBLIC ROUTES (USER) ---------------- //
 router.get("/", (req, res) => { res.send("Welcome to Home page"); });
