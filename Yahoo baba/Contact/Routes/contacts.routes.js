import express from "express";
import {
  getContacts,
  showContact,
  AddContact,
  SaveContact,
  updatePage,
  updcontacts,
  deleteContact,
} from "../controller/contacts.controllers.js";

const router = express.Router();

// Home Page Route
router.get("/", getContacts);

router.get("/show-contact/:id", showContact);

router.get("/add-contact", AddContact);

router.post("/add-contact", SaveContact);

router.get("/update-contact/:id", updatePage);

router.post("/update-contact/:id", updcontacts);

router.get("/delete-contact/:id", deleteContact);

export default router;
