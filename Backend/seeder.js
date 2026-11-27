import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/product.js";
import User from "./models/Users.js";
import Cart from "./models/Cart.js";
import products from "./data/asos_products_for_schema_with_sku.json" with { type: "json" };

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");

    // Delete existing products, users and carts
    await Product.deleteMany({});
    await User.deleteMany({});
    await Cart.deleteMany({});

    // Create a default admin user
    const createdUser = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "123456",
      role: "admin",
    });

    // Assign the new user's ID to every product
    const sampleProducts = products.map((product) => {
      const { user, ...productData } = product;

      return {
        ...productData,
        user: createdUser._id,
      };
    });

    // Insert ASOS products
    await Product.insertMany(sampleProducts, { ordered: false });

    console.log("ASOS products seeded successfully!");
  } catch (error) {
    console.error("Error seeding data:", error);
  } finally {
    await mongoose.disconnect();
  }
};

seedData();

