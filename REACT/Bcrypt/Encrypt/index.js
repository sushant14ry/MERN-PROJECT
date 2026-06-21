import dotenv from "dotenv";
dotenv.config();

import express from "express";
import encryptData from "./controller/encrypt.controller.js";
import cors from "cors";

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  cors({
    origin: process.env.CLIENT,
  }),
);

app.post("/", encryptData);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Server is Running on Port : ${port}`);
});
