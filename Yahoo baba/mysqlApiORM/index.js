import express from "express";
import Contact from "./models/contact.js";
import sequelize from "./models/index.js";

const app = express();

const port = process.env.PORT || 3000;

// ORM DataBase
sequelize
  .sync()
  .then(() => console.log("Database Table Created"))
  .catch((err) => console.log(err));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.send("Hello World");
});

// Read All Contacts
app.get("/contacts", async (req, res) => {
  try {
    const contacts = await Contact.findAll();
    res.json(contacts);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// create Contacts
app.post("/contacts", async (req, res) => {
  try {
    const contacts = await Contact.create(req.body);
    res.json(contacts);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Read Single Contacts
app.get("/contacts/:id", async (req, res) => {
  const contacts = await Contact.findByPk(req.params.id);
  if (!contacts) {
    return res.status(404).send({ message: "Contact Not Found" });
  }
  res.json(contacts);
  try {
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Update Contacts
app.put("/contacts/:id", async (req, res) => {
  try {
    const contacts = await Contact.findByPk(req.params.id);
    if (!contacts) {
      return res.status(404).send({ message: "Contact Not Found" });
    }
    await Contact.update(req.body, { where: { id: req.params.id } });
    const updated_contact = await Contact.findByPk(req.params.id);
    res.json(updated_contact);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Delete Contacts
app.delete("/contacts/:id", async (req, res) => {
  try {
    const contacts = await Contact.findByPk(req.params.id);
    if (!contacts) {
      return res.status(404).send({ message: "Contact Not Found" });
    }
    await Contact.destroy({ where: { id: req.params.id } });
    res.json({ message: "Contact Deleted" });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
