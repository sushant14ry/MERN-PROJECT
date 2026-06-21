import express from "express";

const app = express();

app.listen(5000, () => {
  console.log("Server is Running on Port 5000");
});

app.get("/", (req, res) => {
  res.send("Hello Users !");
});

app.get("/product", (req, res) => {
  res.send("Hello Products !");
});

app.get("/login", (req, res) => {
  res.send("Hello Login");
});
