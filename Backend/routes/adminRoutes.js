import express from "express";
import User from "../models/Users.js";
import protect from "../middleware/authMiddleware.js";
import { admin } from "../middleware/authMiddleware.js";
import ContactMessage from "../models/ContactMessage.js";
import Product from "../models/product.js";

const router = express.Router();

//@route GET /api/admin/users
//@desc GET all users (Admin only)
//@accesss Private/admin
router.get("/users", protect, admin, async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

//@route POST /api/admin/users
//@desc Add a new user (admin only)
//@accesss Private/admin
router.post("/users", protect, admin, async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    let user = await User.findOne({ email });
    console.log("adminUser",user)
    if (user) {
      return res.status(400).json({ message: "User already exists !" });
    }

    user = new User({
      name,
      email,
      password,
      role: role || "customer",
    });
    await user.save();
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
//@route PUT /api/admin/users/:id
//@desc Update user info  (admin only ) - Name,email and role
//@accesss Private/admin
router.put("/users/:id", protect, admin, async (req, res) => {
  try {
    let user = await User.findById(req.params.id);

    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.eamil || user.email;
      user.role = req.body.role || user.role;
    }
    const updatedUser = await user.save();
    res.json({ message: "User updated successfully", user: updatedUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

//@route Delete /api/admin/users/:id
//@desc Delete a user 
//@accesss Private/admin
router.delete("/users/:id", protect, admin, async (req, res) => {
  try {
    let user = await User.findById(req.params.id);

    if (user) {
        await user.deleteOne();
        res.json({ message: "User deleted successfully !" });
    }else{
        res.json(404).json({message:"User not foun"})
    }
  }
  catch(error){
    console.log(error);
    res.status(500).json({message:"Server error"})
  }
});
// GET /api/admin/messages
// Get all customer contact messages (Admin only)
router.get("/messages", protect, admin, async (req, res) => {
  try {
    const messages = await ContactMessage.find({})
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      messages,
    });
  } catch (error) {
    console.error("Fetch Contact Messages Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch contact messages",
    });
  }
});


// PUT /api/admin/messages/:id/read
// Mark a message as read (Admin only)
router.put("/messages/:id/read", protect, admin, async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status: "Read" },
      { new: true, runValidators: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message marked as read",
      contactMessage: message,
    });
  } catch (error) {
    console.error("Update Contact Message Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update message",
    });
  }
});


// DELETE /api/admin/messages/:id
// Delete a contact message (Admin only)
router.delete("/messages/:id", protect, admin, async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact message deleted successfully",
    });
  } catch (error) {
    console.error("Delete Contact Message Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete message",
    });
  }
});
// @route GET /api/admin/contact-messages
// @desc Get all customer contact messages
// @access Private/Admin

router.get(
  "/contact-messages",
  protect,
  admin,
  async (req, res) => {
    try {
      const messages = await ContactMessage.find({})
        .sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        messages,
      });
    } catch (error) {
      console.error("Fetch Contact Messages Error:", error);

      res.status(500).json({
        success: false,
        message: "Unable to fetch contact messages",
      });
    }
  }
);

// @route PUT /api/admin/contact-messages/:id
// @desc Mark contact message as read
// @access Private/Admin

router.put(
  "/contact-messages/:id",
  protect,
  admin,
  async (req, res) => {
    try {
      const message = await ContactMessage.findById(
        req.params.id
      );

      if (!message) {
        return res.status(404).json({
          success: false,
          message: "Contact message not found",
        });
      }

      message.status = "Read";

      await message.save();

      res.status(200).json({
        success: true,
        message: "Message marked as read",
        contactMessage: message,
      });
    } catch (error) {
      console.error("Update Contact Message Error:", error);

      res.status(500).json({
        success: false,
        message: "Unable to update message",
      });
    }
  }
);

// @route DELETE /api/admin/contact-messages/:id
// @desc Delete contact message
// @access Private/Admin

router.delete(
  "/contact-messages/:id",
  protect,
  admin,
  async (req, res) => {
    try {
      const message = await ContactMessage.findById(
        req.params.id
      );

      if (!message) {
        return res.status(404).json({
          success: false,
          message: "Contact message not found",
        });
      }

      await message.deleteOne();

      res.status(200).json({
        success: true,
        message: "Contact message deleted successfully",
      });
    } catch (error) {
      console.error("Delete Contact Message Error:", error);

      res.status(500).json({
        success: false,
        message: "Unable to delete message",
      });
    }
  }
);

// @route GET /api/admin/products/check-sku
// @desc Check whether SKU already exists
// @access Private/Admin

router.get(
  "/products/check-sku",
  protect,
  admin,
  async (req, res) => {
    try {
      const sku = req.query.sku?.trim().toUpperCase();

      if (!sku) {
        return res.status(400).json({
          success: false,
          message: "SKU is required.",
        });
      }

      const existingProduct = await Product.findOne({
        sku,
      }).select("_id");

      if (existingProduct) {
        return res.status(200).json({
          success: true,
          available: false,
          message: "This SKU is already in use.",
        });
      }

      return res.status(200).json({
        success: true,
        available: true,
        message: "SKU is available. You can use this SKU.",
      });
    } catch (error) {
      console.error("SKU Availability Check Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to verify SKU. Please try again.",
      });
    }
  }
);
export default router;
