import Contact from "../models/contacts.models.js";
import mongoose from "mongoose";

// Home Page Controller
const getContacts = async (req, res) => {
  try {
    const { page = 1, limit = 4 } = req.query;
    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
    };

    // Pagination Section Start
    const result = await Contact.paginate({}, options);
    // res.send(result);
    res.render("home", {
      totalDocs: result.totalDocs,
      limit: result.limit,
      totalPages: result.totalPages,
      CurrentPage: result.page,
      Counter: result.pagingCounter,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      Contacts: result.docs,
    });
  } catch (error) {
    res.render("500", { message: error });
  }
};

// Show Contact Controller
const showContact = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.render("404", { message: "Invalid Id." });
  }
  try {
    // const contact = await Contact.findOne({ _id: req.params.id });
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.render("404", { message: "Contact not found." });

    res.render("show-contact", { contact });
  } catch (error) {
    res.render("500", { message: error });
  }
};

// Add Contact Controller
const AddContact = (req, res) => {
  res.render("add-contact");
};

// Save Contact Controller
const SaveContact = async (req, res) => {
  // Node js Method
  // const newContact = await Contact.insertOne({
  //   fname: req.body.fname,
  //   lname: req.body.lname,
  //   phone: req.body.phone,
  //   email: req.body.email,
  //   address: req.body.address,
  // });
  // res.redirect("/");

  try {
    // Mongoose Method
    await Contact.create(req.body);
    res.redirect("/");
  } catch (error) {
    res.render("500", { message: error });
  }
};

// Update Contact Page Controller
const updatePage = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.render("404", { message: "Invalid Id." });
  }
  try {
    const updContact = await Contact.findById(req.params.id);
    if (!updContact)
      return res.render("404", { message: "Contact not found." });
    res.render("update-contact", { updContact });
  } catch (error) {
    res.render("500", { message: error });
  }
};

// Update Contact Controller
const updcontacts = async (req, res) => {
  // const { fname, lname, phone, email, address } = req.body;
  // // Same form name and Database name
  // const updatedContact = await Contact.findByIdAndUpdate(req.params.id, {
  //   fname,
  //   lname,
  //   phone,
  //   email,
  //   address,
  // });
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.render("404", { message: "Invalid Id." });
  }
  try {
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body
    );
    if (!updatedContact)
      return res.render("404", { message: "Contact not found." });
    res.redirect("/");
  } catch (error) {
    res.render("500", { message: error });
  }
};

// Delete Contact Controller
const deleteContact = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.render("404", { message: "Invalid Id." });
  }

  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);
    if (!deletedContact)
      return res.render("404", { message: "Contact not found." });
    res.redirect("/");
  } catch (error) {
    res.render("500", { message: error });
  }
};

export {
  getContacts,
  showContact,
  AddContact,
  SaveContact,
  updatePage,
  updcontacts,
  deleteContact,
};
