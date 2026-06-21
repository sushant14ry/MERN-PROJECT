import express from "express";
import mysql from "mysql2";

const app = express();
const port = process.env.PORT || 3000;

// Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "contact",
});

db.connect((err) => {
  if (err) {
    console.log("Error in Database Connection" + err.stack);
    return;
  } else {
    console.log("Database Connected");
  }
});

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Home Page");
});

// Real All Contacts
app.get("/contacts", (req, res) => {
  db.query("select * from contacts", (err, rows) => {
    if (err) {
      return res.status(500).send(err);
    }

    res.send(rows);
  });
});

// Create Contacts
app.post("/create", (req, res) => {
  const { first_name, last_name, email, phone, address } = req.body;
  const sql =
    "insert into contacts(first_name, last_name, email, phone, address)values(?,?,?,?,?)";

  db.query(
    sql,
    [first_name, last_name, email, phone, address],
    (err, result) => {
      if (err) {
        return res.status(500).send(err);
      }

      res.send({
        message: "Contact Created Successfully",
        id: result.insertId,
      });
    }
  );
});

// Real Single Contacts
app.get("/contacts/:id", (req, res) => {
  db.query(
    "select * from contacts where id = ?",
    [req.params.id],
    (err, row) => {
      if (err) {
        return res.status(500).send(err);
      }

      if (row.length === 0) {
        return res.status(404).send({ message: "Contact Not Found" });
      }

      res.send(row[0]);
    }
  );
});

// Update Contacts
app.put("/contacts/:id", (req, res) => {
  const { first_name, last_name, email, phone, address } = req.body;
  const sql =
    "update contacts set first_name = ?, last_name = ?, email = ?, phone = ?, address = ? where id = ?";

  db.query(
    sql,
    [first_name, last_name, email, phone, address, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).send(err);
      }

      if (result.affectedRows === 0) {
        return res.status(404).send({ message: "Contact Not Found" });
      }

      res.send({
        message: "Contact Updated Successfully",
      });
    }
  );
});

// Delete Contacts
app.delete("/contacts/:id", (req, res) => {
  db.query(
    "delete from contacts where id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).send(err);
      }

      if (result.affectedRows === 0) {
        return res.status(404).send({ message: "Contact Not Found" });
      }

      res.send({
        message: "Contact Deleted Successfully",
      });
    }
  );
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
