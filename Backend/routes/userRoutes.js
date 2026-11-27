import express from "express";
import User from "../models/Users.js";
import jwt from "jsonwebtoken";
import protect from "../middleware/authMiddleware.js";
import { admin } from "../middleware/authMiddleware.js";

const router = express.Router();

//@route POST /api/users/register
//@desc Register a new user
//@access Public
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    //Register logic
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ 
      message: "User already exists !" 
    });

    user = new User({ name, email, password });
    // console.log("register user ",user)
    await user.save();

    //Created JWT payload
    const payload = {
      user: {
        id: user._id,
        role: user.role,
      },
    };

    //Sign and reutrn the token along with user data
    let token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "40h" });
    // jwt.sign() directly throw error ... !

    res.status(201).json({
      user: {
        _id: user._id,

        name: user.name,

        email: user.email,

        role: user.role,
      },

      token: token,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error", Error: err.message });
  }
});

//@route POST /api/users/login
//@desc Authenticate user
//@access Public
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    //Find the user by email in DB
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    //Created JWT payload
    const payload = {
      user: {
        id: user._id,
        role: user.role,
      },
    };

    //Sign and reutrn the token along with user data
    let token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "40h" });
    // jwt.sign() directly throw error ... !

    res.json({
      user: {
        _id: user._id,

        name: user.name,

        email: user.email,

        role: user.role,
      },

      token: token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
        message:"Server Error"
    })
  }
});

//@route GET /api/users/profile
//@dwsc Get logged-in users's profile (PROTECTED ROUTE)
//@access Private
router.get("/profile",protect,async (req,res)=>{
    res.json(req.user)
})

export default router;
