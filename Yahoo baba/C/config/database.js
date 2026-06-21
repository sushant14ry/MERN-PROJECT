import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

// Database connection
const connectDB = () => {
  mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to MongoDB");
  });
};

export default connectDB;
