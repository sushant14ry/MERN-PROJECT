import express from "express";
import cookieParser from "cookie-parser";
import csrf from "csurf";

const app = express();

// Middleware
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Cookies Middleware
app.use(cookieParser());
const csrfProtection = csrf({ cookie: true });

// Create Routes
app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/myform", csrfProtection, (req, res) => {
  res.render("form", { csrfToken: req.csrfToken() });
});

app.post("/save", csrfProtection, (req, res) => {
  res.send(req.body);
});

app.listen(3000, () => {
  console.log("Server is Runnin on Port No 3000");
});
