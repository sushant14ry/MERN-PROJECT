import express from "express";
import cookiesParser from "cookie-parser";

const app = express();

// Create Middleware
app.use(cookiesParser("mysecretKey123"));

// Create Routes
app.get("/", (req, res) => {
  var home = "Home Page";
  //   const username = req.cookies.user;
  const username = req.signedCookies.user;
  if (!username) {
    res.send(`${home} : No Cookies Found`);
  }
  res.send(`${home} : Cookies Found ${username}`);
});

app.get("/set-cookie", (req, res) => {
  res.cookie("user", "sushant", {
    maxAge: 900000,
    httpOnly: true,
    signed: true,
  });
  res.send(`Cookie has been Set`);
});

app.get("/get-cookie", (req, res) => {
  const username = req.signedCookies.user;
  if (!username) {
    res.send("No Cookies Found");
  }
  res.send(`Cookies Found ${username}`);
});

app.get("/del-cookie", (req, res) => {
  res.clearCookie("user");
  res.send(`Cookies has been Deleted !`);
});

app.listen(3000, () => {
  console.log("Server is Running on Port 3000");
});
