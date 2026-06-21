const dotenv = require("dotenv");
dotenv.config();

const {
  SingUp,
  SingIn,
  updateImage,
  fetchImage,
} = require("./controller/user.controller");
const {
  createFile,
  fetchFiles,
  deleteFile,
  downloadFiles,
} = require("./controller/file.controller");
const { fetchDashboard } = require("./controller/dashboard.controller");
const { VerifyToken } = require("./controller/token.controller");
const { ShareFile, FetchHistory } = require("./controller/share.controller");
const AuthMiddleware = require("./middleware/Auth.middleware");

const mongoose = require("mongoose");
mongoose
  .connect(process.env.DB)
  .then(() => {
    console.log("connected");
  })
  .catch(() => {
    console.log("Failed");
  });

const express = require("express");
const { v4: uniqueId } = require("uuid");
const cors = require("cors");

const multer = require("multer");
const storage = multer.diskStorage({
  destination: (req, file, next) => {
    next(null, "files/");
  },
  filename: (req, file, next) => {
    const nameArr = file.originalname.split(".");
    const ext = nameArr.pop();
    const name = `${uniqueId()}.${ext}`;
    next(null, name);
  },
});
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1000 * 1000 * 200,
  },
});

const root = process.cwd();
console.log(root);
const app = express();
const path = require("path");
app.listen(process.env.PORT || 5000, (req, res) => {
  console.log("Server is Runnin on Port 5000");
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static("view"));
// app.use(
//   cors({
//     origin: "http://127.0.0.1:5500",
//   }),
// );

// UI EndPoint
const getpath = (filename) => {
  return path.join(root, "view", filename);
};

app.get("/singup", (req, res) => {
  res.sendFile(getpath("singup.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(getpath("index.html"));
});

app.get("/", (req, res) => {
  res.sendFile(getpath("index.html"));
});

app.get("/dashboard", (req, res) => {
  res.sendFile(getpath("app/dashboard.html"));
});

app.get("/history", (req, res) => {
  res.sendFile(getpath("app/history.html"));
});

app.get("/files", (req, res) => {
  res.sendFile(getpath("app/files.html"));
});

// API EndPoint
app.post("/api/singup", SingUp);
app.post("/api/login", SingIn);

app.put("/api/profile", AuthMiddleware, upload.single("picture"), updateImage);
app.get("/api/profile/", AuthMiddleware, fetchImage);

// API Prefix
app.post("/api/file", AuthMiddleware, upload.single("file"), createFile);
app.get("/api/file", AuthMiddleware, fetchFiles);
app.delete("/api/file/:id", AuthMiddleware, deleteFile);
app.get("/api/file/download/:id", AuthMiddleware, downloadFiles);
app.get("/api/dashboard", AuthMiddleware, fetchDashboard);

app.post("/api/token/verify", VerifyToken);
app.post("/api/share", AuthMiddleware, ShareFile);
app.get("/api/share", AuthMiddleware, FetchHistory);

// Not Found
app.use((req, res) => {
  res.status(404).json({ message: "End Point Not Found" });
});
