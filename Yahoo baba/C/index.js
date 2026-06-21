// const express = require("express");
// const mongoose = require("mongoose");
// const Contact = require("./modals/contacts.modal.js");

import express from "express";
import contactRoutes from "./Routes/contact.routes.js";
import connectDB from "./config/database.js";

// Database connection
connectDB();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Routes
app.use("/", contactRoutes);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
