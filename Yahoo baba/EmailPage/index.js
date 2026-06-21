import express from "express";
import nodemailer from "nodemailer";
import path from "node:path";
import fs from "fs";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// Send Email Configuration
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  //   STARTTLS: TRUE, // if you have SSL Certificate
  auth: {
    user: "csushant224@gmail.com",
    pass: "mvgkrlgtrzoqldce",
  },
});

// Send Mail to Customer
app.post("/send_email", async (req, res) => {
  const { to, subject, text } = req.body;

  try {
    const info = await transporter.sendMail({
      from: '"NexShop Online" <csushant224@gmail.com>',
      to: to,
      subject: subject,
      //   text: text,
      html: "<b>Hello Sushant</b>",

      // Send Attachment
      //   attachments: [
      //     {
      //       filename: "r.pdf",
      //       path: path.join(dirname, "files", "r.pdf"),
      //     },
      //   ],
      // html: '<b>Hello</b>
    });
    res.json({ message: "Email Send Successfully.", info });
  } catch (error) {
    res.status(500).json({ message: "Failed to send Email", error });
  }
});

app.get("/", (req, res) => {
  res.render("email");
});

app.listen(port, () => {
  console.log(`Server is Running on Port no : http://localhost:${port}/`);
});
