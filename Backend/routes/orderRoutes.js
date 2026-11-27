import express from "express";
import Order from "../models/Orders.js";
import protect from "../middleware/authMiddleware.js";
const router = express.Router();

//@route GET /api/oredrs/my-orders
//@desc GET logged-in user's orders
//@access Private
router.get("/my-orders" , protect , async (req,res) => {
    
    try {
          console.log({
        user: req.user,
      });
        //Find orders for the authenticates user
        const orders = await Order.find({user :  req.user._id}).sort({
            createdAt:-1, // sort by most recent orders
        });

        res.json(orders);

    } catch (error) {
        console.error(error);
        res.status(500).json({message: " Server error"})
    }
})
// @route GET /api/orders/:id
// @desc Get order details by ID
// @access Private

router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }
 
    // Ensure the order belongs to the logged-in user
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Not authorized to view this order",
      });
    }

    return res.status(200).json(order);
  } catch (error) {
    console.error("Get order details error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid order ID",
      });
    }

    return res.status(500).json({
      message: "Server error",
    });
  }
});






export default router;