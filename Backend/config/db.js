import moongose from "mongoose";
const connectDB = async () => {
  try {
    await moongose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected Successfully....");
  } catch (err) {
    console.error("MongoDB connection failed.", err);
    process.exit(1)
  }
};

export default connectDB;