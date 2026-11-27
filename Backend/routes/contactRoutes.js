import express from "express";
import ContactMessage from "../models/ContactMessage.js";

const router = express.Router();

// @route POST /api/contact
// @desc Save customer contact message
// @access Public

router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const contactMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Your message has been submitted successfully",
      contactMessage,
    });
  } catch (error) {
    console.error("Contact Form Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to submit your message",
    });
  }
});

export default router;