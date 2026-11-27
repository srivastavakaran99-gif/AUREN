// import mongoose from "mongoose";

// const orderItemSchema = new mongoose.Schema({
//   productId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Product",
//     required: true,
//   },

//   name: {
//     type: String,
//     required: true,
//   },

//   image: {
//     type: String,
//     required: true,
//   },

//   price: {
//     type: Number,
//     required: true,
//   },

//   size: {
//     type: String,
//   },

//   color: {
//     type: String,
//   },

//   quantity: {
//     type: Number,
//     required: true,
//   },
// });

// const orderSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },

//     orderItems: {
//       type: [orderItemSchema],
//       required: true,
//     },

//     shippingAddress: {
//       address: {
//         type: String,
//         required: true,
//       },

//       city: {
//         type: String,
//         required: true,
//       },

//       postalCode: {
//         type: String,
//         required: true,
//       },

//       country: {
//         type: String,
//         required: true,
//       },
//     },

//     paymentMethod: {
//       type: String,
//       required: true,
//     },

//     totalPrice: {
//       type: Number,
//       required: true,
//     },

//     isPaid: {
//       type: Boolean,
//       default: false,
//     },

//     paidAt: {
//       type: Date,
//     },

//     isDelivered: {
//       type: Boolean,
//       default: false,
//     },

//     deliveredAt: {
//       type: Date,
//     },

//     paymentStatus: {
//       type: String,
//       default: "pending",
//     },

//     status: {
//       type: String,
//       default: "Processing",
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// export default mongoose.model("Order", orderSchema);

//================ ALPHA 1


import mongoose from "mongoose";

// Order Product Schema
const orderItemSchema = new mongoose.Schema({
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

  purchasePrice: {
    type: Number,
    required: true,
    min: 0,
  },

  category: {
    type: String,
  },

  gender: {
    type: String,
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
  },
});

// Main Order Schema
const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    orderItems: {
      type: [orderItemSchema],
      required: true,
    },

    // Customer Shipping Details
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
      default: "USD",
    },

    // Exchange Rate Used During Payment
    exchangeRate: {
      type: Number,
      default: null,
    },

    // Complete Payment Gateway Information
    paymentDetails: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    // Razorpay Transaction Information
    razorpayOrderId: {
      type: String,
      default: null,
    },

    razorpayPaymentId: {
      type: String,
      default: null,
    },

    // Payment Status
    isPaid: {
      type: Boolean,
      default: false,
    },

    paidAt: {
      type: Date,
    },

    // Delivery Status
    isDelivered: {
      type: Boolean,
      default: false,
    },

    deliveredAt: {
      type: Date,
    },

    paymentStatus: {
      type: String,
      default: "pending",
    },

    status: {
      type: String,
      default: "Processing",
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;