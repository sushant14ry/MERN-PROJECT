const express = require("express");
const app = express();

const port = 3000;
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false })); // for form data
app.use(express.static("public")); // css file

app.get("/", (req, res) => {
  res.send("Hello Home Page");
});

// app.get("/ab", (req, res) => {
//   res.send("<h1>Hello About Page</h1>");
// });

app.get("/ab", (req, res) => {
  let items = ["Apple", "Banana", "Cherry", "Orange"];
  res.render("about", {
    title: "About",
    message: "Welcome to EJS",
    items,
  });
});

app.get("/form", (req, res) => {
  res.render("form", { msg: null });
});

app.post("/submit", (req, res) => {
  const name = req.body.myname;

  const msg = `Hello ${name} You Submited the Form`;
  res.render("form", { msg: msg });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
