import express from "express";
import passport from "passport";
import session from "express-session";
import "./auth/google.js";

const app = express();

// Session Setup
app.use(
  session({
    secret: "mysecret",
    resave: false,
    saveUninitialized: true,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// Create Middleware for Google Auth
function authCheck(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/");
}

// Create Routes
app.get("/", (req, res) => {
  res.send('<a href="/auth/google">Login With Google</a>');
});

// Google Auth Routes
app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/",
    successRedirect: "/profile",
  })
);

// User Profile Dashboard After Login
app.get("/profile", authCheck, (req, res) => {
  if (!req.isAuthenticated()) {
    return res.redirect("/");
  }
  //   console.log(req.user);
  res.send(`
    <h1>Welcome, ${req.user.displayName}</h1>
    <img src='${req.user.photos[0].value}' />
    <h2>${req.user.emails[0].value}</h2>
    <a href='/logout'>Logout</a>
    
    `);
});

// User Logout
app.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("/");
  });
});

// Running Server
app.listen(3000, () => {
  console.log("Server is Running on Port no : 3000");
});
