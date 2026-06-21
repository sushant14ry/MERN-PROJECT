import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

// Database connection
const ConnectDB = () => {
  mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to MongoDB");
  });
};

export default ConnectDB;
