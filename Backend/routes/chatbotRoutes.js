import express from "express";
import chatbotService from "../services/chatbotService.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// ============================================
// DETECT ACCOUNT-RELATED QUERIES
// ============================================

const isAccountQuery = (message) => {
  const text = message.toLowerCase();

  const orderKeywords =
    /\b(order|orders|tracking|track|delivery|delivered|shipment|parcel|dispatch|dispatched)\b|mera order|meri order|mujhe order|kaha tak|kahan tak|kha tak|pahuncha|pahucha|pahucha hai/i;

  const cancellationKeywords =
    /\b(cancel|cancellation|cancelled|canceled)\b|nahi chahiye|nhi chahiye|na chahiye|mat chahiye|wapas karna|order hata do|chaeye|chahiye nahi|krwana hai|karwana hai/i;

  const orderIdPattern =
    /\b[a-fA-F0-9]{24}\b/;

  const confirmationKeywords =
    /^(yes|no|yes please|no thanks|confirm|confirmed|cancel it|cancel my order|yes cancel|yes cancel my order|proceed|proceed with cancellation|dont cancel|do not cancel|keep my order|stop)$/i;

  return (
    orderKeywords.test(text) ||
    cancellationKeywords.test(text) ||
    orderIdPattern.test(text) ||
    confirmationKeywords.test(text)
  );
};

// ============================================
// CHATBOT MESSAGE API
// ============================================

router.post("/message", async (req, res) => {
  try {
    const { message } = req.body;

    // Validate message
    if (
      !message ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message.",
      });
    }

    if (message.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Message cannot exceed 1000 characters.",
      });
    }

    // ============================================
    // ACCOUNT-RELATED QUERIES
    // ============================================

    if (isAccountQuery(message)) {
      const token = req.headers.authorization;

      // User not logged in
      if (!token || !token.startsWith("Bearer ")) {
        const result = await chatbotService(
          message.trim(),
          null
        );

        return res.status(200).json({
          success: true,
          reply: result.reply,
          products: result.products,
        });
      }

      // Verify user authentication
      return protect(req, res, async () => {
        try {
          const userId = req.user._id;

          const result = await chatbotService(
            message.trim(),
            userId
          );

          return res.status(200).json({
            success: true,
            reply: result.reply,
            products: result.products,
          });

        } catch (error) {
          console.error("Chatbot API Error:", error);

          return res.status(500).json({
            success: false,
            message: "Unable to process your message. Please try again.",
          });
        }
      });
    }

    // ============================================
    // GENERAL / PRODUCT QUERIES
    // ============================================

    const result = await chatbotService(
      message.trim(),
      null
    );

    return res.status(200).json({
      success: true,
      reply: result.reply,
      products: result.products,
    });

  } catch (error) {
    console.error("Chatbot API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process your message. Please try again.",
    });
  }
});

export default router;