import express from "express";
import session from "express-session";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import user from "./model/user.model.js";

const app = express();

// Database Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/loginSystem")
  .then(() => console.log("DB Connected !"));

// Middleware
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create Session Middleware
app.use(
  session({
    secret: "1234",
    resave: false,
    saveUninitialized: false,
  })
);

// InBuilt Middleware
let CheckLogin = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.redirect("login");
  }
};

// Routes
app.get("/", CheckLogin, (req, res) => {
  res.send(
    `<h1>Home Page</h1><p> Hello,  ${req.session.user}
      </p> <a href="/logout">Logout</a>`
  );
});

app.get("/profile", CheckLogin, (req, res) => {
  res.send(
    `<h1>Profile Page</h1><p> Hello,  ${req.session.user}
      </p> <a href="/logout">Logout</a>`
  );
});

app.get("/login", (req, res) => {
  if (req.session.user) {
    res.redirect("/");
  } else {
    res.render("login", { error: null });
  }
});

app.get("/register", (req, res) => {
  res.render("register", { error: null });
});

// Register User
app.post("/save", async (req, res) => {
  const { username, userpsw } = req.body;
  const haspsw = await bcrypt.hash(userpsw, 10);
  await user.create({ username, userpsw: haspsw });

  const users = await user.findOne({ username });
  if (!users) return res.render("register", { error: "User Already Register" });
  res.redirect("/login");
});

// Login User
app.post("/login", async (req, res) => {
  const { username, userpsw } = req.body;

  // Find User From Database
  const users = await user.findOne({ username });
  if (!users) return res.render("login", { error: "User Not Found" });

  // Match Password from Database
  const isMatch = await bcrypt.compare(userpsw, users.userpsw);
  if (!isMatch) return res.render("login", { error: "Invalid Password" });

  req.session.user = username;

  res.redirect("/");
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

app.listen(3000, () => {
  console.log("Server started at port 3000");
});
