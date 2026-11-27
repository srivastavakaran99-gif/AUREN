// import express from "express";
// import Razorpay from "razorpay";
// import crypto from "crypto";

// import Checkout from "../models/Checkout.js";
// import Product from "../models/product.js";
// import protect from "../middleware/authMiddleware.js";

// const router = express.Router();

// const getRazorpayInstance = () => {
//   const keyId = process.env.RAZORPAY_KEY_ID;
//   const keySecret = process.env.RAZORPAY_KEY_SECRET;

//   if (!keyId || !keySecret) {
//     throw new Error("Razorpay API credentials are missing.");
//   }

//   return new Razorpay({
//     key_id: keyId,
//     key_secret: keySecret,
//   });
// };

// // Convert USD to INR
// const getExchangeRate = () => {
//   const rate = Number(process.env.EXCHANGE_RATE || 90);

//   if (!Number.isFinite(rate) || rate <= 0) {
//     throw new Error("Invalid exchange rate configuration.");
//   }

//   return rate;
// };

// // Create Razorpay Order
// router.post("/create-order", protect, async (req, res) => {
//   try {
//     const { checkoutId } = req.body;

//     if (!checkoutId) {
//       return res.status(400).json({
//         message: "Checkout ID is required.",
//       });
//     }

//     const checkout = await Checkout.findOne({
//       _id: checkoutId,
//       user: req.user._id,
//     });

//     if (!checkout) {
//       return res.status(404).json({
//         message: "Checkout not found.",
//       });
//     }

//     if (checkout.isPaid || checkout.isFinalized) {
//       return res.status(400).json({
//         message: "This checkout has already been completed.",
//       });
//     }

//     if (!checkout.checkoutItems?.length) {
//       return res.status(400).json({
//         message: "Checkout has no products.",
//       });
//     }

//     // Fetch actual product prices from database
//     let totalUSD = 0;
//     const verifiedItems = [];

//     for (const item of checkout.checkoutItems) {
//       const product = await Product.findById(item.productId);

//       if (!product || !product.isPublished) {
//         return res.status(400).json({
//           message: `Product unavailable: ${item.name}`,
//         });
//       }

//       const quantity = Number(item.quantity);

//       if (!Number.isInteger(quantity) || quantity < 1) {
//         return res.status(400).json({
//           message: "Invalid product quantity.",
//         });
//       }

//       const price = Number(product.price);

//       if (!Number.isFinite(price) || price < 0) {
//         return res.status(400).json({
//           message: "Invalid product price.",
//         });
//       }

//       totalUSD += price * quantity;

//       verifiedItems.push({
//         productId: product._id,
//         name: product.name,
//         image: product.images?.[0]?.url || "",
//         price,
//         size: item.size,
//         color: item.color,
//         quantity,
//       });
//     }

//     const exchangeRate = getExchangeRate();
//     const totalINR = totalUSD * exchangeRate;
//     const amountInPaise = Math.round(totalINR * 100);

//     if (!Number.isSafeInteger(amountInPaise) || amountInPaise <= 0) {
//       return res.status(400).json({
//         message: "Invalid payment amount.",
//       });
//     }

//     const razorpay = getRazorpayInstance();

//     const razorpayOrder = await razorpay.orders.create({
//       amount: amountInPaise,
//       currency: "INR",
//       receipt: `checkout_${checkout._id}`,
//       notes: {
//         checkoutId: checkout._id.toString(),
//         userId: req.user._id.toString(),
//       },
//     });

//     // Save verified prices and Razorpay order reference
//     checkout.checkoutItems = verifiedItems;
//     checkout.totalPrice = Number(totalUSD.toFixed(2));
//     checkout.paymentMethod = "Razorpay";
//     checkout.paymentCurrency = "USD";
//     checkout.razorpayOrderId = razorpayOrder.id;

//     await checkout.save();

//     return res.status(201).json({
//       message: "Razorpay order created successfully.",
//       orderId: razorpayOrder.id,
//       amount: amountInPaise,
//       currency: "INR",
//       keyId: process.env.RAZORPAY_KEY_ID,
//     });
//   } catch (error) {
//     console.error("Razorpay order creation error:", error);

//     return res.status(500).json({
//       message: "Unable to create Razorpay order.",
//     });
//   }
// });

// // Verify Razorpay Payment
// router.post("/verify-payment", protect, async (req, res) => {
//   try {
//     const {
//       checkoutId,
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//     } = req.body;

//     if (
//       !checkoutId ||
//       !razorpay_order_id ||
//       !razorpay_payment_id ||
//       !razorpay_signature
//     ) {
//       return res.status(400).json({
//         message: "Payment verification details are incomplete.",
//       });
//     }

//     const checkout = await Checkout.findOne({
//       _id: checkoutId,
//       user: req.user._id,
//     });

//     if (!checkout) {
//       return res.status(404).json({
//         message: "Checkout not found.",
//       });
//     }

//     if (checkout.isFinalized) {
//       return res.status(400).json({
//         message: "This checkout has already been finalized.",
//       });
//     }

//     if (checkout.isPaid) {
//       return res.status(200).json({
//         message: "Payment has already been verified.",
//         success: true,
//       });
//     }

//     if (
//       checkout.paymentMethod !== "Razorpay" ||
//       checkout.razorpayOrderId !== razorpay_order_id
//     ) {
//       return res.status(400).json({
//         message: "Invalid Razorpay order reference.",
//       });
//     }

//     // Verify HMAC SHA256 signature
//     const generatedSignature = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     const receivedBuffer = Buffer.from(razorpay_signature, "hex");
//     const generatedBuffer = Buffer.from(generatedSignature, "hex");

//     if (
//       receivedBuffer.length !== generatedBuffer.length ||
//       !crypto.timingSafeEqual(receivedBuffer, generatedBuffer)
//     ) {
//       return res.status(400).json({
//         message: "Invalid payment signature.",
//       });
//     }

//     const razorpay = getRazorpayInstance();

//     // Confirm payment status, amount and order on Razorpay
//     const payment = await razorpay.payments.fetch(razorpay_payment_id);

//     const exchangeRate = getExchangeRate();
//     const expectedAmount = Math.round(
//       checkout.totalPrice * exchangeRate * 100
//     );

//     if (
//       payment.order_id !== razorpay_order_id ||
//       payment.amount !== expectedAmount ||
//       payment.currency !== "INR" ||
//       payment.status !== "captured"
//     ) {
//       return res.status(400).json({
//         message: "Payment details do not match the checkout.",
//       });
//     }

//     checkout.isPaid = true;
//     checkout.paymentStatus = "Paid";
//     checkout.razorpayPaymentId = razorpay_payment_id;
//     checkout.paidAt = new Date();

//     checkout.paymentDetails = {
//       gateway: "Razorpay",
//       orderId: razorpay_order_id,
//       paymentId: razorpay_payment_id,
//       signature: razorpay_signature,
//       amount: payment.amount,
//       currency: payment.currency,
//       status: payment.status,
//       method: payment.method,
//     };

//     await checkout.save();

//     return res.status(200).json({
//       success: true,
//       message: "Payment verified successfully.",
//       checkoutId: checkout._id,
//     });
//   } catch (error) {
//     console.error("Razorpay verification error:", error);

//     return res.status(500).json({
//       message: "Payment verification failed.",
//     });
//   }
// });

// export default router;

//---------ALPHA 1

import express from "express";
import Razorpay from "razorpay";
import crypto from "crypto";

import Checkout from "../models/Checkout.js";
import Product from "../models/product.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// ============================================
// RAZORPAY INSTANCE
// ============================================

const getRazorpayInstance = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error("Razorpay API credentials are missing.");
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
};

// ============================================
// EXCHANGE RATE
// ============================================

const getExchangeRate = () => {
  const rate = Number(process.env.EXCHANGE_RATE || 90);

  if (!Number.isFinite(rate) || rate <= 0) {
    throw new Error("Invalid exchange rate configuration.");
  }

  return rate;
};

// ============================================
// OPTIONAL RAZORPAY MAXIMUM LIMIT
// ============================================

const getMaximumOrderAmount = () => {
  const configuredLimit = process.env.RAZORPAY_MAX_ORDER_AMOUNT_INR;

  // No hardcoded merchant limit.
  // Razorpay will enforce its actual account limit.
  if (!configuredLimit) {
    return null;
  }

  const limit = Number(configuredLimit);

  if (!Number.isFinite(limit) || limit <= 0) {
    throw new Error(
      "Invalid RAZORPAY_MAX_ORDER_AMOUNT_INR configuration."
    );
  }

  return limit;
};

// ============================================
// USD TO INR CONVERSION
// ============================================

const convertUSDToINRPaise = (amountUSD, exchangeRate) => {
  const totalINR = Number(
    (amountUSD * exchangeRate).toFixed(2)
  );

  const amountInPaise = Math.round(totalINR * 100);

  if (
    !Number.isSafeInteger(amountInPaise) ||
    amountInPaise < 100
  ) {
    throw new Error("Invalid Razorpay payment amount.");
  }

  return {
    totalINR,
    amountInPaise,
  };
};

// ============================================
// CREATE RAZORPAY ORDER
// POST /api/razorpay/create-order
// ============================================

router.post("/create-order", protect, async (req, res) => {
  try {
    const { checkoutId } = req.body;

    // ----------------------------------------
    // VALIDATE CHECKOUT ID
    // ----------------------------------------

    if (!checkoutId) {
      return res.status(400).json({
        success: false,
        message: "Checkout ID is required.",
      });
    }

    // ----------------------------------------
    // FIND CHECKOUT
    // ----------------------------------------

    const checkout = await Checkout.findOne({
      _id: checkoutId,
      user: req.user._id,
    });

    if (!checkout) {
      return res.status(404).json({
        success: false,
        message: "Checkout not found.",
      });
    }

    if (checkout.isPaid || checkout.isFinalized) {
      return res.status(400).json({
        success: false,
        message: "This checkout has already been completed.",
      });
    }

    if (!checkout.checkoutItems?.length) {
      return res.status(400).json({
        success: false,
        message: "Checkout has no products.",
      });
    }

    // ----------------------------------------
    // FETCH VERIFIED PRODUCT PRICES
    // ----------------------------------------

    let totalUSD = 0;

    const verifiedItems = [];

    for (const item of checkout.checkoutItems) {
      const product = await Product.findById(item.productId);

      if (!product || !product.isPublished) {
        return res.status(400).json({
          success: false,
          message: `Product unavailable: ${item.name}`,
        });
      }

      const quantity = Number(item.quantity);

      if (!Number.isSafeInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: `Invalid quantity for ${product.name}.`,
        });
      }

      const price = Number(product.price);

      if (
        !Number.isFinite(price) ||
        price <= 0
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid price for ${product.name}.`,
        });
      }

      const itemTotal = price * quantity;

      totalUSD += itemTotal;

      verifiedItems.push({
        productId: product._id,
        name: product.name,
        image: product.images?.[0]?.url || "",
        price,
        size: item.size,
        color: item.color,
        quantity,
      });

      // Debug information
      console.log("Verified Product:", {
        name: product.name,
        priceUSD: price,
        quantity,
        itemTotalUSD: itemTotal,
      });
    }

    totalUSD = Number(totalUSD.toFixed(2));

    if (!Number.isFinite(totalUSD) || totalUSD <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid checkout total.",
      });
    }

    // ----------------------------------------
    // CONVERT USD TO INR
    // ----------------------------------------

    const exchangeRate = getExchangeRate();

    const {
      totalINR,
      amountInPaise,
    } = convertUSDToINRPaise(totalUSD, exchangeRate);

    // ----------------------------------------
    // LOG PAYMENT CALCULATION
    // ----------------------------------------

    console.log("--------------------------------");
    console.log("RAZORPAY PAYMENT CALCULATION");
    console.log("--------------------------------");

    console.log("Checkout ID:", checkout._id.toString());
    console.log("Total USD:", totalUSD);
    console.log("Exchange Rate:", exchangeRate);
    console.log("Total INR:", totalINR);
    console.log("Amount in Paise:", amountInPaise);

    console.log("--------------------------------");

    // ----------------------------------------
    // VALIDATE OPTIONAL MERCHANT LIMIT
    // ----------------------------------------

    const maximumAmount = getMaximumOrderAmount();

    if (
      maximumAmount !== null &&
      totalINR > maximumAmount
    ) {
      return res.status(400).json({
        success: false,
        message:
          `Order amount exceeds the configured payment limit of ₹${maximumAmount}.`,
        maximumAmount,
        requestedAmount: totalINR,
      });
    }

    // ----------------------------------------
    // CREATE RAZORPAY ORDER
    // ----------------------------------------

    const razorpay = getRazorpayInstance();

    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaise,
      currency: "INR",

      receipt: `checkout_${checkout._id}`,

      notes: {
        checkoutId: checkout._id.toString(),
        userId: req.user._id.toString(),
      },
    });

    // ----------------------------------------
    // SAVE CHECKOUT INFORMATION
    // ----------------------------------------

    checkout.checkoutItems = verifiedItems;

    // Canonical product/order price remains USD.
    checkout.totalPrice = totalUSD;

    checkout.priceCurrency = "USD";

    // Razorpay payment currency.
    checkout.paymentCurrency = "INR";

    // Save exchange rate used for payment.
    checkout.exchangeRate = exchangeRate;

    checkout.paymentMethod = "Razorpay";

    checkout.razorpayOrderId = razorpayOrder.id;

    await checkout.save();

    // ----------------------------------------
    // RESPONSE
    // ----------------------------------------

    return res.status(201).json({
      success: true,

      message: "Razorpay order created successfully.",

      orderId: razorpayOrder.id,

      amount: razorpayOrder.amount,

      currency: razorpayOrder.currency,

      keyId: process.env.RAZORPAY_KEY_ID,
    });

  } catch (error) {
    console.error("Razorpay order creation error:", {
      statusCode: error.statusCode,
      description: error.error?.description,
      code: error.error?.code,
      message: error.message,
    });

    const razorpayDescription = error.error?.description;

    if (
      razorpayDescription?.includes(
        "Amount exceeds maximum amount allowed"
      )
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Your order amount exceeds the maximum transaction limit allowed by Razorpay. Please contact support or try a smaller order.",
        code: "RAZORPAY_AMOUNT_LIMIT_EXCEEDED",
      });
    }

    return res.status(
      error.statusCode >= 400 && error.statusCode < 500
        ? error.statusCode
        : 500
    ).json({
      success: false,
      message:
        razorpayDescription ||
        "Unable to create Razorpay order.",
    });
  }
});

// ============================================
// VERIFY RAZORPAY PAYMENT
// POST /api/razorpay/verify-payment
// ============================================

router.post("/verify-payment", protect, async (req, res) => {
  try {
    const {
      checkoutId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    // ----------------------------------------
    // VALIDATE REQUEST
    // ----------------------------------------

    if (
      !checkoutId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification details are incomplete.",
      });
    }

    if (!process.env.RAZORPAY_KEY_SECRET) {
      throw new Error("Razorpay API credentials are missing.");
    }

    // ----------------------------------------
    // FIND CHECKOUT
    // ----------------------------------------

    const checkout = await Checkout.findOne({
      _id: checkoutId,
      user: req.user._id,
    });

    if (!checkout) {
      return res.status(404).json({
        success: false,
        message: "Checkout not found.",
      });
    }

    if (checkout.isFinalized) {
      return res.status(400).json({
        success: false,
        message: "This checkout has already been finalized.",
      });
    }

    if (checkout.isPaid) {
      return res.status(200).json({
        success: true,
        message: "Payment has already been verified.",
      });
    }

    // ----------------------------------------
    // VALIDATE RAZORPAY ORDER REFERENCE
    // ----------------------------------------

    if (
      checkout.paymentMethod !== "Razorpay" ||
      checkout.razorpayOrderId !== razorpay_order_id
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid Razorpay order reference.",
      });
    }

    // ----------------------------------------
    // VERIFY HMAC SHA256 SIGNATURE
    // ----------------------------------------

    const generatedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(
        `${razorpay_order_id}|${razorpay_payment_id}`
      )
      .digest("hex");

    const receivedBuffer = Buffer.from(
      razorpay_signature,
      "hex"
    );

    const generatedBuffer = Buffer.from(
      generatedSignature,
      "hex"
    );

    if (
      receivedBuffer.length !== generatedBuffer.length ||
      !crypto.timingSafeEqual(
        receivedBuffer,
        generatedBuffer
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature.",
      });
    }

    // ----------------------------------------
    // FETCH PAYMENT FROM RAZORPAY
    // ----------------------------------------

    const razorpay = getRazorpayInstance();

    const payment = await razorpay.payments.fetch(
      razorpay_payment_id
    );

    // ----------------------------------------
    // VERIFY EXPECTED PAYMENT AMOUNT
    // ----------------------------------------

    const exchangeRate = Number(checkout.exchangeRate);

    if (
      !Number.isFinite(exchangeRate) ||
      exchangeRate <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid saved exchange rate.",
      });
    }

    const expectedAmount = Math.round(
      Number(checkout.totalPrice) * exchangeRate * 100
    );

    if (
      payment.order_id !== razorpay_order_id ||
      payment.amount !== expectedAmount ||
      payment.currency !== "INR" ||
      payment.status !== "captured"
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details do not match the checkout.",
      });
    }

    // ----------------------------------------
    // SAVE PAYMENT INFORMATION
    // ----------------------------------------

    checkout.isPaid = true;

    checkout.paymentStatus = "Paid";

    checkout.priceCurrency = "USD";

    checkout.paymentCurrency = payment.currency;

    checkout.exchangeRate = exchangeRate;

    checkout.razorpayPaymentId = razorpay_payment_id;

    checkout.paidAt = new Date();

    checkout.paymentDetails = {
      gateway: "Razorpay",

      orderId: razorpay_order_id,

      paymentId: razorpay_payment_id,

      signature: razorpay_signature,

      amount: payment.amount,

      currency: payment.currency,

      status: payment.status,

      method: payment.method,

      capturedAt: new Date(),
    };

    await checkout.save();

    // ----------------------------------------
    // SUCCESS RESPONSE
    // ----------------------------------------

    return res.status(200).json({
      success: true,

      message: "Payment verified successfully.",

      checkoutId: checkout._id,

      paymentId: razorpay_payment_id,

      amount: payment.amount,

      currency: payment.currency,
    });

  } catch (error) {
    console.error("Razorpay verification error:", {
      statusCode: error.statusCode,
      description: error.error?.description,
      message: error.message,
    });

    return res.status(
      error.statusCode >= 400 && error.statusCode < 500
        ? error.statusCode
        : 500
    ).json({
      success: false,
      message:
        error.error?.description ||
        "Payment verification failed.",
    });
  }
});

export default router;