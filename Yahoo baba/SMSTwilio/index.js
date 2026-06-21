import express from "express";
import twilio from "twilio";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const accountsid = process.env.TWILIO_ACCOUNT_SID;
const authtoken = process.env.TWILIO_AUTH_TOKEN;
const client = new twilio(accountsid, authtoken);

// Create Routes
app.get("/", (req, res) => {
  res.render("sms");
});

app.post("/send_sms", async (req, res) => {
  const { to, message } = req.body;
  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to,
    });
    res.status(200).json({
      sid: result.sid,
      message: "SMS Send Successfully",
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to Send SMS", error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server is Running on Port no : http://localhost:${port}/`);
});
