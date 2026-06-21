import express from "express";
import ConnectDB from "./Config/database.js";
import contactRoutes from "./Routes/contacts.routes.js";

const app = express();

const port = process.env.PORT;

// Database connection
ConnectDB();

// middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

// Routes
app.use("/", contactRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
