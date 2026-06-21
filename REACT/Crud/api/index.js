import express from "express";
import dotenv from "dotenv";
dotenv.config();

import cors from "cors";

import mongoose from "mongoose";
import {
  createProduct,
  deleteProduct,
  fetchProduct,
  updateProduct,
} from "./controller/product.controller.js";
mongoose.connect(process.env.DB_URI);

const app = express();
const PORT = process.env.PORT || 3200;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
// Routes
app.post("/product", createProduct);
app.get("/product", fetchProduct);
app.delete("/product/:id", deleteProduct);
app.put("/product/:id", updateProduct);

app.listen(PORT, (req, res) => {
  console.log(`Server is Running on Port : ${PORT}`);
});
