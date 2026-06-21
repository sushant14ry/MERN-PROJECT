import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import User from "./models/user.model.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Connect Database
mongoose
  .connect("mongodb://127.0.0.1:27017/userdemo")
  .then(() => console.log("Database Connected ! "));

// Get All Users
app.get("/api/users", async (req, res) => {
  const users = await User.find();
  res.json({ data: users });
});

app.listen(3000, () => {
  console.log("Server is Runnin Port no : 3000");
});
