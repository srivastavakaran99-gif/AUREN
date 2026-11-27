// import express from "express";
// import Order from "../models/Orders.js";
// import protect, { admin } from "../middleware/authMiddleware.js";
// const router = express.Router();

// //@route GET /api/admin/orders
// //@desc GET all order (admin only)
// //@access Private/Admin
// router.get("/", protect, admin, async (req, res) => {
//   try {
//     const orders = await Order.find({}).populate("user", "name email");
//     res.json(orders);
//   } catch (error) {
//     console.error(error);
//     res.json(500).json({ message: "Server Error" });
//   }
// });

// //@route PUt /api/admin/orders/:id
// //@desc Update order status
// //@access private/admin
// router.put("/:id", protect, admin, async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id).populate("user", "name");
//     if (order) {
//       order.status = req.body.status || order.status;
//       order.isDelivered = req.body.status === "Delivered";

//       order.deliveredAt = req.body.status === "Delivered" ? Date.now() : null;

//       const updatedOrder = await order.save();
//       res.json(updatedOrder);
//     } else {
//       res.status(404).json({ message: "Order not found" });
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server Error" });
//   }
// });

// //@route Delete /api/admin/orders/:id
// //@desc Delete an order
// //@access private/admin
// router.delete("/:id", protect, admin, async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id);
//     if (order) {
//       await order.deleteOne();
//       res.json({ message: "Order removed" });
//     } else {
//       res.status(404).json({ message: "Order not found" });
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server Error" });
//   }
// });

// export default router;
//----------------- alpha 1
import express from "express";

import Order from "../models/Orders.js";

import protect, { admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// ============================================
// GET ALL ORDERS (ADMIN ONLY)
// GET /api/admin/orders
// ============================================

router.get("/", protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(orders);

  } catch (error) {
    console.error("Admin Get Orders Error:", error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
});

// ============================================
// UPDATE ORDER STATUS (ADMIN ONLY)
// PUT /api/admin/orders/:id
// ============================================

router.put("/:id", protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    // Update order status
    if (req.body.status) {
      order.status = req.body.status;
    }

    // Update delivery information
    if (req.body.status === "Delivered") {
      order.isDelivered = true;

      order.deliveredAt = order.deliveredAt || new Date();
    } else if (req.body.status) {
      order.isDelivered = false;

      order.deliveredAt = null;
    }

    const updatedOrder = await order.save();

    // Return updated order with customer information
    await updatedOrder.populate("user", "name email");

    return res.status(200).json(updatedOrder);

  } catch (error) {
    console.error("Admin Update Order Error:", error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
});

// ============================================
// DELETE ORDER (ADMIN ONLY)
// DELETE /api/admin/orders/:id
// ============================================

router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    await order.deleteOne();

    return res.status(200).json({
      message: "Order removed successfully",
    });

  } catch (error) {
    console.error("Admin Delete Order Error:", error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
});

export default router;