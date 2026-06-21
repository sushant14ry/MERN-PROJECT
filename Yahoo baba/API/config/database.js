import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const ConnectDB = () => {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("Connected to Mongo DB");
    })
    .catch((err) => console.log(err));
};

export default ConnectDB;
