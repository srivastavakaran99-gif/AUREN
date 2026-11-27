import jwt from "jsonwebtoken";
import Users from "../models/Users.js";
import dotenv from "dotenv";
dotenv.config();

//Middleware to protect routes 
//(Authorization Middleware)
const protect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decode = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await Users.findById(decode.user.id).select("-password"); //Exclude password
    
      next();
    } catch (error) {
      console.error("Token verification failed :", error);
      res.status(401).json({
        message: "Not authorized, token fialed",
      });
    }
  } else {
    res.status(401).json({
      message: "Not authorized, no token provided",
    });
  }
};

//Middleware to check if the user is an admin
//Authorization Middleware - Admin Only
export const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    console.log("Not authorized as an admin");
    res.status(403).json({
      message: "Not authorized as an admin",
    });
  }
};


export default protect;
