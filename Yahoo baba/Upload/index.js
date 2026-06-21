import express from "express";

const app = express();

// Form Validation
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Upload file Using Multer
import multer from "multer";
import path from "path";

//======= make a Storage for Upload files ===================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    const newFileName = Date.now() + path.extname(file.originalname);
    cb(null, newFileName);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "fileupload") {
    // Accept images only
    if (file.mimetype == "image/jpeg" || file.mimetype == "image/png") {
      cb(null, true);
    } else {
      cb(new Error("Only Images are allowed !"), false);
    }
  } else if (file.fieldname === "filedoc") {
    // Accept doc files only
    if (file.mimetype == "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF are allowed for Doccuments !"), false);
    }
  } else {
    cb(new Error("Unknown field name !"), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
  fileFilter: fileFilter,
});

// File Upload Section
app.get("/", (req, res) => {
  res.render("upload");
});

// Submit File Upload
// app.post("/fileupload", upload.array("fileupload", 3), (req, res) => {
//   if (!req.files || req.files.length === 0) {
//     return res.status(400).send("Please upload a file");
//   }
//   res.send(req.files);
// });

// Multiple File Upload with different field names
app.post(
  "/fileupload",
  upload.fields([
    { name: "fileupload", maxCount: 1 },
    { name: "filedoc", maxCount: 3 },
  ]),
  (req, res) => {
    if (!req.files || req.files.length === 0) {
      return res.status(400).send("Please upload a file");
    }
    res.send(req.files);
  }
);

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return res.status(400).send("Error : Too many files uploaded !");
    }
    return res
      .status(400)
      .send(
        "Something went wrong with Multer: " + err.message + ":" + err.code
      );
  } else if (err) {
    return res
      .status(500)
      .send("Something went wrong with Multer: " + err.message);
  }
  next();
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
