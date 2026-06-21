import express from "express";
const router = express.Router();
import {
  getAllContacts,
  showSingleContact,
  addContact,
  addContactPost,
  updateContact,
  updateContactPost,
  deleteContact,
} from "../Controller/contact.controller.js";

// Routes
router.get("/", getAllContacts);

// Single Contact Route
router.get("/showContact/:id", showSingleContact);

// Add Contact Route
router.get("/addContact", addContact);

// Submit Contact Post Route
router.post("/addContact", addContactPost);

// Update Contact Route
router.get("/updateContact/:id", updateContact);

// Update Contact Post Route
router.post("/updateContact/:id", updateContactPost);

router.get("/deleteContact/:id", deleteContact);

export default router;
