import mongoose from "mongoose";

// ============================================
// CHECKOUT ITEM SCHEMA
// ============================================

const checkoutItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },

  name: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  size: {
    type: String,
  },

  color: {
    type: String,
  },

  quantity: {
    type: Number,
    required: true,
    default: 1,
  },
});

// ============================================
// CHECKOUT SCHEMA
// ============================================

const checkoutSchema = new mongoose.Schema(
  {
    // Customer Information
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Checkout Products
    checkoutItems: {
      type: [checkoutItemSchema],
      required: true,
    },

    // Shipping Address
    shippingAddress: {
      address: {
        type: String,
        required: true,
      },

      city: {
        type: String,
        required: true,
      },

      postalCode: {
        type: String,
        required: true,
      },

      country: {
        type: String,
        required: true,
      },

      phone: {
        type: String,
        default: "",
      },
    },

    // Payment Method
    paymentMethod: {
      type: String,
      enum: ["Razorpay"],
      required: true,
    },

    // Original Order Amount (Always USD)
    totalPrice: {
      type: Number,
      required: true,
    },

    priceCurrency: {
      type: String,
      default: "USD",
    },

    // Actual Currency Charged by Payment Gateway
    paymentCurrency: {
      type: String,
      default: "INR",
    },

    // Exchange Rate Used During Payment
    exchangeRate: {
      type: Number,
      default: null,
    },

    // Payment Information
    isPaid: {
      type: Boolean,
      default: false,
    },

    paidAt: {
      type: Date,
    },

    paymentStatus: {
      type: String,
      default: "pending",
    },

    paymentDetails: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    // Razorpay Information
    razorpayOrderId: {
      type: String,
      default: null,
    },

    razorpayPaymentId: {
      type: String,
      default: null,
    },

    // Checkout Finalization
    isFinalized: {
      type: Boolean,
      default: false,
    },

    finalizedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const Checkout = mongoose.model("Checkout", checkoutSchema);

export default Checkout;