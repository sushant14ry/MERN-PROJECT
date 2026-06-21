import categoriesModel from "../models/categories.model.js";
import newsModel from "../models/news.model.js";
import { validationResult } from "express-validator";

const allCategory = async (req, res) => {
  const categories = await categoriesModel.find();
  res.render("admin/categories", { categories, role: req.role });
};
const addCategoryPage = async (req, res) => {
  res.render("admin/categories/create", { role: req.role, errors: 0 });
};

const addCategory = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render("admin/categories/create", {
      role: req.role,
      errors: errors.array(),
    });
  }
  try {
    await categoriesModel.create(req.body);
    res.redirect("/admin/categories");
  } catch (error) {
    res.status(400).render("admin/404");
  }
};
const updateCategoryPage = async (req, res, next) => {
  const catId = req.params.id;
  try {
    const category = await categoriesModel.findById(catId);
    if (!category) return res.status(404).send("Category Not Found");
    res.render("admin/categories/update", {
      category,
      role: req.role,
      errors: 0,
    });
  } catch (error) {
    next(error);
  }
};
const updateCategory = async (req, res, next) => {
  const catId = req.params.id;

  // if you want to use form validation below the form
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const category = await categoriesModel.findById(catId);
    return res.render("admin/categories/update", {
      category,
      role: req.role,
      errors: errors.array(),
    });
  }

  try {
    // if you want to save slug then use findbyId and save Method()
    const category = await categoriesModel.findById(catId);
    if (!category) return res.status(404).send("Category Not Found");

    category.name = req.body.name;
    category.description = req.body.description;

    await category.save();
    res.redirect("/admin/categories");
  } catch (error) {
    next(error);
  }
};
const deleteCategory = async (req, res, next) => {
  const catId = req.params.id;
  // try {
  //   const category = await categoriesModel.findByIdAndDelete(catId);
  //   if (!category) return res.status(404).send("Category Not Found");
  //   res.json({ success: true });
  // } catch (error) {
  //   next(error);
  // }

  try {
    const categories = await categoriesModel.findById(catId);
    if (!categories) return res.status(404).send("Category Not Found");

    // if you want to delete Category wich is not related with any article
    const article = await newsModel.findOne({ categories: catId });
    if (article) {
      return res.status(400).json({
        success: false,
        message: "Categories is Associated with an Articles",
      });
    }

    await categories.deleteOne();
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};

export {
  allCategory,
  addCategoryPage,
  addCategory,
  updateCategoryPage,
  updateCategory,
  deleteCategory,
};
