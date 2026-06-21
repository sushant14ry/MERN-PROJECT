import express from "express";
import { body, validationResult } from "express-validator";

const app = express();
// const router = express.Router();

// Form Validation
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Upload file Using Multer
import multer from "multer";
import path from "path";

//====== make a Storage for Upload files ===================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    const newFileName = Date.now() + path.extname(file.originalname);
    cb(null, newFileName);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
});

// File Upload Section
app.get("/file", (req, res) => {
  res.render("upload");
});

// Submit File Upload
app.post("/fileupload", upload.single("fileupload"), (req, res) => {
  res.send(req.file);
});

// App Middleware
const mymiddleware = (req, res, next) => {
  const d = new Date();
  console.log(`${req.method}  ${req.url}`);
  console.log(`Date : ${d.getDate()} / ${d.getMonth()}`);
  next();
};

const myOtherMiddleware = (req, res, next) => {
  console.log("Second Middleware");
  next();
};

// Using Router Level Middleware
const router = express.Router();

router.use((req, res, next) => {
  console.log("Router Level Middleware");
  next();
});

// App Middleware Routes
app.get("/", myOtherMiddleware, (req, res) => {
  res.send("<h1>Home Page</h1>");
});

app.get("/ab", mymiddleware, myOtherMiddleware, (req, res) => {
  res.send("<h1>About Page</h1>");
});

// Form Route
var validationRegistration = [
  body("username")
    .notEmpty()
    .withMessage("username is required.")
    .isLength({
      min: 5,
      max: 15,
    })
    .withMessage("username must be between 5-15 characters.")
    .trim()
    .isAlpha()
    .withMessage("username must contain only letters.")
    .custom((value) => {
      if (value === "admin") {
        throw new Error("username 'admin' is not allowed.");
      }
      return true;
    })
    .customSanitizer((value) => {
      return value.toLowerCase();
    }),

  body("email")
    .isEmail()
    .withMessage("Please enter a valid email address.")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 5, max: 10 })
    .withMessage("Password must be between 5-10 characters.")
    .isStrongPassword()
    .withMessage(
      "Password must include at least one uppercase letter, one lowercase letter, one number, and one symbol."
    ),

  body("age")
    .isNumeric()
    .withMessage("Age must be a number.")
    .isInt({ min: 18, max: 40 })
    .withMessage("Age must be between 18 and 40."),

  body("city")
    .isIn(["Delhi", "Mumbai", "Bangalore"])
    .withMessage("City must be either Delhi, Mumbai, or Bangalore."),
];

// Form Field Routes
app.get("/form", (req, res) => {
  res.render("form", { errors: 0 });
});

app.post("/saveForm", validationRegistration, (req, res) => {
  const error = validationResult(req);
  if (error.isEmpty()) {
    res.send(req.body);
  }
  res.render("form", { errors: error.array() });
});

// Router Middleware Routes
router.get("/user", (req, res) => {
  res.send("<h1>User Page</h1>");
});

app.use("/", router);

// 404 Middleware
app.use((req, res) => {
  res.send("<h1>404 Page Not Found</h1>");
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
  next();
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
