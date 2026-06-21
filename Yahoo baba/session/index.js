import express from "express";
import session from "express-session";
import MongoStore from "connect-mongo";

const app = express();

// Create Middleware
app.use(
  session({
    secret: "secretpsw",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: "mongodb://127.0.0.1:27017/sessiondb",
      collectionName: "mysessions",
    }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 },
  })
);

// Create Routes
app.get("/", (req, res) => {
  if (req.session.username) {
    res.send(`<h1>Username from Session is : ${req.session.username}`);
  } else {
    res.send(`<h1>No Username Found in Session !`);
  }
});

app.get("/set-username", (req, res) => {
  req.session.username = "sushant";
  res.send("<h1>Username has been Set in Session</h1>");
});

app.get("/get-username", (req, res) => {
  if (req.session.username) {
    res.send(`<h1>Username from Session is : ${req.session.username}`);
  } else {
    res.send(`<h1>No Username Found in Session !`);
  }
});

app.get("/contact", (req, res) => {
  if (req.session.username) {
    res.send(`<h1>Username from Session is : ${req.session.username}`);
  } else {
    res.send(`<h1>No Username Found in Session !`);
  }
});

app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).send("Failed to destroy Session.");
    }
    res.send("<h1>Session destroy Successfully.</h1>");
  });
});

app.listen(3000, () => {
  console.log("Server Running on Port 3000");
});
