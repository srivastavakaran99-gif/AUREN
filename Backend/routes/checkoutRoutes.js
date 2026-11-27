import express from "express";

import Checkout from "../models/Checkout.js";
import Cart from "../models/Cart.js";
import Order from "../models/Orders.js";
import Product from "../models/product.js";

import protect from "../middleware/authMiddleware.js";

import checkFinancialAlerts from "../utils/financialAlertService.js";

const router = express.Router();

// ============================================
// CREATE CHECKOUT SESSION
// POST /api/checkout
// ============================================

router.post("/", protect, async (req, res) => {
  const {
    checkoutItems,
    shippingAddress,
    paymentMethod,
    totalPrice,
  } = req.body;

  // Validate checkout items
  if (!checkoutItems || checkoutItems.length === 0) {
    return res.status(400).json({
      message: "No items in checkout",
    });
  }

  // Only Razorpay is supported
  if (paymentMethod?.toLowerCase() !== "razorpay") {
    return res.status(400).json({
      message: "Invalid payment method. Only Razorpay is supported.",
    });
  }

  try {
    const newCheckout = await Checkout.create({
      user: req.user._id,

      checkoutItems,

      shippingAddress,

      paymentMethod: "Razorpay",

      totalPrice,

      paymentStatus: "Pending",

      isPaid: false,
    });

    console.log(`Checkout created for user: ${req.user._id}`);

    return res.status(201).json(newCheckout);
  } catch (error) {
    console.error("Error creating checkout session:", error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
});

// ============================================
// FINALIZE CHECKOUT AND CREATE ORDER
// POST /api/checkout/:id/finalize
// ============================================

router.post("/:id/finalize", protect, async (req, res) => {
  try {
    const checkout = await Checkout.findById(req.params.id);

    if (!checkout) {
      return res.status(404).json({
        message: "Checkout not found",
      });
    }

    if (checkout.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Not authorized to finalize this checkout",
      });
    }

    if (checkout.isFinalized) {
      return res.status(400).json({
        message: "Checkout already finalized",
      });
    }

    if (!checkout.isPaid) {
      return res.status(400).json({
        message: "Checkout is not paid",
      });
    }

    // ----------------------------------------
    // FETCH ACTUAL PRODUCT DETAILS FROM DB
    // ----------------------------------------

    const productIds = checkout.checkoutItems.map(
      (item) => item.productId
    );

    const products = await Product.find({
      _id: { $in: productIds },
    }).select("_id purchasePrice category gender");

    const productMap = new Map(
      products.map((product) => [
        product._id.toString(),
        product,
      ])
    );

    // ----------------------------------------
    // CREATE ORDER ITEMS WITH PRICE SNAPSHOT
    // ----------------------------------------

    const orderItems = checkout.checkoutItems.map((item) => {
      const product = productMap.get(item.productId.toString());

      if (!product) {
        throw new Error(
          `Product not found: ${item.productId}`
        );
      }

      if (
        typeof product.purchasePrice !== "number" ||
        !Number.isFinite(product.purchasePrice) ||
        product.purchasePrice < 0
      ) {
        throw new Error(
          `Invalid purchase price for product: ${product._id}`
        );
      }

      return {
        productId: product._id,

        name: item.name,
        image: item.image,

        price: item.price,
        purchasePrice: product.purchasePrice,

        category: product.category,
        gender: product.gender,

        size: item.size,
        color: item.color,

        quantity: item.quantity,
      };
    });

    // ----------------------------------------
    // DETERMINE ACTUAL PAYMENT CURRENCY
    // ----------------------------------------

    const paymentMethod = checkout.paymentMethod;

    const paymentDetails = checkout.paymentDetails || null;

    const actualPaymentCurrency =
      paymentDetails?.currency || "INR";

    // ----------------------------------------
    // CREATE FINAL ORDER
    // ----------------------------------------

    const finalOrder = await Order.create({
      user: checkout.user,

      orderItems,

      shippingAddress: checkout.shippingAddress,

      paymentMethod,

      // Original order amount is always USD.
      totalPrice: checkout.totalPrice,

      priceCurrency: "USD",

      // Actual currency charged by Razorpay.
      paymentCurrency: actualPaymentCurrency,

      // Preserve Razorpay payment details.
      paymentDetails,

      razorpayOrderId: checkout.razorpayOrderId || null,

      razorpayPaymentId: checkout.razorpayPaymentId || null,

      // Exchange rate snapshot, if available.
      exchangeRate: checkout.exchangeRate || null,

      isPaid: true,

      paidAt: checkout.paidAt,

      isDelivered: false,

      paymentStatus: "paid",

      status: "Processing",
    });

    // ----------------------------------------
    // MARK CHECKOUT AS FINALIZED
    // ----------------------------------------

    checkout.isFinalized = true;

    checkout.finalizedAt = new Date();

    await checkout.save();

    // ----------------------------------------
    // DELETE USER CART
    // ----------------------------------------

    await Cart.findOneAndDelete({
      user: checkout.user,
    });

    // ----------------------------------------
    // CHECK FINANCIAL ALERTS
    // ----------------------------------------

    checkFinancialAlerts().catch((error) => {
      console.error("Financial Alert Trigger Error:", error);
    });

    console.log(
      "Financial alert check triggered after order creation."
    );

    // ----------------------------------------
    // SEND FINAL ORDER RESPONSE
    // ----------------------------------------

    return res.status(201).json(finalOrder);

  } catch (error) {
    console.error("Checkout finalization error:", error);

    return res.status(500).json({
      message: error.message || "Server error",
    });
  }
});

export default router;