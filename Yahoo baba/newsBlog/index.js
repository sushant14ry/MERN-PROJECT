import express from "express";
import mongoose from "mongoose";
import path from "node:path";
import expressEjsLayouts from "express-ejs-layouts";
import cookieParser from "cookie-parser";
import flash from "connect-flash";
import miniyHTML from "express-minify-html-terser";
import compression from "compression";

import frontend from "./routes/frontend.js";
import adminPannel from "./routes/admin.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

// Create Middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(express.static(path.join("public"), { maxAge: "1d" }));
app.use(cookieParser());
app.use(expressEjsLayouts);
app.set("layout", "layout");

// Compression data to make light weight website
app.use(compression({}));

// Minify HTML
app.use(
  miniyHTML({
    override: true,
    exception_url: false,
    htmlMinifier: {
      removeComments: true,
      collapseWhitespace: true,
      collapseBooleanAttributes: true,
      removeAttributeQuotes: true,
      removeEmptyAttributes: true,
      minifyJS: true,
    },
  })
);

// View Engine
app.set("view engine", "ejs");

// Database Connection
mongoose.connect(process.env.MONGODB_URI).then(() => {
  console.log("Database Connected !");
});

// Admin Pannel Middleware
app.use("/admin", (req, res, next) => {
  res.locals.layout = "admin/layout";
  next();
});

// Admin Pannel Middleware
app.use("/admin", adminPannel);

// Create Routes
// Frontend Middleware
app.use("/", frontend);

// Running Server
app.listen(3000, () => {
  console.log("Server is Running on Port No : 3000");
});
