import express from "express";
import Razorpay from "razorpay";
import path from "path";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

app.get("/", (req, res) => {
  res.render("index", { key: process.env.RAZORPAY_KEY_ID });
});

// Create Order Route
app.post("/create-order", async (req, res) => {
  try {
    const options = {
      amount: req.body.amount,
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
    console.log(order);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Verify Payment
app.post("/verify-payment", async (req, res) => {
  try {
    const { razporpay_payment_id, razorpay_order_id, razorpay_signature } =
      req.body;
    const secret = process.env.RAZORPAY_KEY_SECRET;

    const body = razorpay_order_id + " | " + razporpay_payment_id;
    const isValidSignature = validatePaymentVerification(
      body,
      razorpay_signature,
      secret
    );

    if (isValidSignature) {
      res.status(200).json({ status: "ok" });
      console.log("Payment Verification Successfull");
    } else {
      res.status(400).json({ status: "varification_failed" });
      console.log("Payment Verification Failed ");
    }
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Payment Success
app.get("/payment-success", (req, res) => {
  res.render("success");
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
