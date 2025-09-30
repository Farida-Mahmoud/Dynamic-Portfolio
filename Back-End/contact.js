const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
// const nodemailer = require("nodemailer");

// Schema
const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Model
const Contact = mongoose.model("Contact", contactSchema);

// ---------------- PUBLIC ROUTES ----------------
router.get("/", (req, res) => {
  res.send("Welcome to Contact page");
});

router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    /*
    // Configure email transporter
    let transporter = nodemailer.createTransport({
      service: "gmail", // You can use Outlook, Yahoo, etc.
      auth: {
        user: process.env.EMAIL_USER, // your email
        pass: process.env.EMAIL_PASS, // your app password
      },
    });

    // Send email
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_RECEIVER || process.env.EMAIL_USER, // where messages go
      subject: `New Contact Form Submission: ${contact.subject}`,
      text: `
        Name: ${contact.name}
        Email: ${contact.email}
        Subject: ${contact.subject}
        Message: ${contact.message}
      `,
      html: `
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${contact.name}</p>
        <p><b>Email:</b> ${contact.email}</p>
        <p><b>Subject:</b> ${contact.subject}</p>
        <p><b>Message:</b> ${contact.message}</p>
      `,
    });
    */

    res
      .status(201)
      .json({ message: " Message saved successfully (email disabled)", contact });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// Get all messages (Admin)
router.get("/all", async (req, res) => {
  try {
    const messages = await Contact.find();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single message (Admin)
router.get("/:id", async (req, res) => {
  try {
    const message = await Contact.findById(req.params.id);
    if (!message) return res.status(404).json({ error: "Message not found" });
    res.json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete message (Admin)
router.delete("/:id", async (req, res) => {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ error: "Message not found" });
    res.json({ message: " Message deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
