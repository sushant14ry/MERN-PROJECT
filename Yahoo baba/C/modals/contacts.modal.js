// const mongoose = require("mongoose");
import mongoose from "mongoose";

const contactSchema = mongoose.Schema({
  firstname: {
    type: String,
  },
  lastname: {
    type: String,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
  },
  address: {
    type: String,
  },
  city: {
    type: String,
  },
});

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;
