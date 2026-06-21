import express from "express";
const app = express();

// Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

// specific Folder
// app.set("views", "./mytemp", "ejs");

app.listen(4000, () => {
  console.log(`Server is Running on Port : 4000`);
});

app.get("/", (req, res) => {
  //   res.send("<h1>Home Page</h1>");
  res.render("home");
});

app.get("/abouts", (req, res) => {
  let items = ["apple", "orange", "banana", "Grapes"];
  const users = [
    { name: "Alice Johnson", age: 25, city: "New York" },
    { name: "Bob Smith", age: 30, city: "Los Angeles" },
    { name: "Charlie Davis", age: 22, city: "Chicago" },
    { name: "Diana Evans", age: 28, city: "Houston" },
    { name: "Ethan Brown", age: 35, city: "Miami" },
  ];

  res.render("about", {
    title: "About Page",
    message: "Welcome to EJS ",
    items,
    users,
  });
});

app.get("/profile", (req, res) => {
  res.render("profile");
});

// EJS Template Form
app.get("/form", (req, res) => {
  res.render("form", { message: null });
});

app.post("/submit", (req, res) => {
  const name = req.body.myname;
  const message = `hello ${name} You Submitted the Form`;
  res.render("form", { message: message });
});

// EJS Template Partials
