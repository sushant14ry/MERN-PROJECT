import Contact from "../modals/contacts.modal.js";
import mongoose from "mongoose";

export const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.render("home", { contacts });
  } catch (error) {
    res.render("500", { message: error.message });
  }
};

export const showSingleContact = async (req, res) => {
  var paramId = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!paramId) {
    res.render("404", { message: "Invalid Contact ID" });
  }

  try {
    const SingleContact = await Contact.findById(req.params.id);
    if (!SingleContact)
      return res.render("404", { message: "Contact Not Found" });

    res.render("showcontact", { contact: SingleContact });
  } catch (error) {
    // res.render("404", { message: error.message });
  }
};

// Add Contact Route
export const addContact = async (req, res) => {
  try {
    await res.render("addcontact");
  } catch (error) {
    res.render("500", { message: error.message });
  }
};

export const addContactPost = async (req, res) => {
  try {
    await Contact.create(req.body);
    res.redirect("/");
  } catch (error) {}
};

// Update Contact Route
export const updateContact = async (req, res) => {
  var paramId = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!paramId) {
    res.render("404", { message: "Invalid Contact ID" });
  }

  try {
    const contacts = await Contact.findById(req.params.id);
    if (!contacts) return res.render("404", { message: "Contact Not Found" });
    res.render("updcontact", { contact: contacts });
  } catch (error) {
    // return res.render("500", { message: error.message });
  }
};

// Update Contact Post Route
export const updateContactPost = async (req, res) => {
  var paramId = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!paramId) {
    res.render("404", { message: "Invalid Contact ID" });
  }

  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body);
    if (!contact) return res.render("404", { message: "Contact Not Found" });
    res.redirect("/");
  } catch (error) {
    // return res.render("500", { message: error.message });
  }
};

// Delete Contact Route
export const deleteContact = async (req, res) => {
  var paramId = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!paramId) {
    res.render("404", { message: "Invalid Contact ID" });
  }

  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.render("404", { message: "Contact Not Found" });
    res.redirect("/");
  } catch (error) {
    // return res.render("500", { message: error.message });
  }
};

export default {
  getAllContacts,
  showSingleContact,
  addContact,
  addContactPost,
  updateContact,
  updateContactPost,
  deleteContact,
};
