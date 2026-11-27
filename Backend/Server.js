import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatbotRoutes from "./routes/chatbotRoutes.js";
import detectCountry from "./utils/detectCountry.js";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js"
import cartRoutes from "./routes/cartRoutes.js"
import checkoutRoutes from "./routes/checkoutRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import uploadRoutes from "./routes/uploadRoutes.js"
import subscribedRouter from "./routes/subscribedRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"
import productAdminRoutes from "./routes/productAdminRoutes.js"
import adminOrderRoutes from "./routes/adminOrderRoutes.js"
import paypalRoutes from "./routes/paypalRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import financialRoutes from "./routes/financialRoutes.js";
import razorpayRoutes from "./routes/razorpayRoutes.js";


dotenv.config()
//=======================================================
const app = express();
app.use(express.json())

app.use(cors())
const PORT = process.env.PORT;
//=======================================================
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(500).json({ message: "Database connection failed" });
  }
});
app.get("/",(req,res)=>{
    res.send("Welcome To AUREN Api !")
})

//API Routes
app.use("/api/users",userRoutes);
app.use("/api/products",productRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/checkout",checkoutRoutes);
app.use("/api/orders",orderRoutes);
app.use("/api/upload",uploadRoutes);
app.use("/api/subscribe",subscribedRouter);
app.use("/api/contact", contactRoutes);
//Admin Only
app.use("/api/admin",adminRoutes);
app.use("/api/admin/products",productAdminRoutes);
app.use("/api/admin/orders",adminOrderRoutes);
app.use("/api/admin/financial", financialRoutes);

//paypal
app.use("/api/paypal", paypalRoutes);

// Razorpay
app.use("/api/razorpay", razorpayRoutes);

//Ai searching of search bar
app.get("/test-country", (req, res) => {
    const currency = detectCountry(req);

    res.status(200).json({
        countryCode: req.headers["cf-ipcountry"] || "Header not found",
        currency
    });
});
app.get("/api/currency", (req, res) => {
    try {
        const currency = detectCountry(req);

        res.status(200).json({
            success: true,
            currency,
        });

    } catch (error) {
        console.error("Currency Detection Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to detect currency",
        });
    }
});
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/chatbot", chatbotRoutes);

app.listen(PORT,()=>{
    console.log("Server Running 9000...")
    connectDB()
})
