import express from "express";
import Studentroutes from "./routes/student.routes.js";
import ConnectDB from "./config/database.js";
import MulterError from "multer";
import cors from "cors";
import auth from "./middleware/auth.js";
import UserRoutes from "./routes/user.routes.js";
import RateLimit from "express-rate-limit";
import helmet from "helmet";

import path from "node:path";

const app = express();

// Database Connection
ConnectDB();

// Port
const PORT = process.env.PORT;

// Create user Request Limit
const limiter = RateLimit({
  windowMs: 1000 * 60, // 1 minute
  max: 5,
  message: "Too many Request from this IP Please Try Again later.",
});

// Create Middleware
app.use(express.urlencoded({ extended: false }));

// Parse Application/json
app.use(express.json());

// Upload folder middleware
app.use("/uploads", express.static(path.join("uploads")));
// app.use(express.static(path.join("uploads")));

// CORS Middleware
app.use(cors());

// Block or Secure from different types of Hacking techniques
app.use(helmet());

// Rate Limit Middleware
app.use(limiter);

// User Routes Middleware
app.use("/api/users", UserRoutes);

// Student Routes Middleware
app.use(auth);
app.use("/api/student", Studentroutes);

// Error Handlin Middleware
app.use((error, req, res, next) => {
  if (error instanceof MulterError) {
    res.status(400).send(`Image Error : ${error.message} : ${error.code}`);
  } else if (error) {
    res.status(500).send(`Something Went Wrong : ${error.message}`);
  }
  next();
});

// Creating Routes
app.get("/", (req, res) => {
  res.send("Home Page");
});

app.listen(PORT, () => {
  console.log(`Server is Running on Port : ${PORT}`);
});
