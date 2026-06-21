import newsModel from "../models/news.model.js";
import categoriesModel from "../models/categories.model.js";
import createError from "../utilities/erro_messag.js";
import { validationResult } from "express-validator";
import fs from "fs";
import path from "path";
import { create } from "domain";

const allArticle = async (req, res, next) => {
  try {
    let articles;
    if (req.role === "admin") {
      articles = await newsModel
        .find()
        .populate("categories", "name")
        .populate("author", "fullname");
    } else {
      articles = await newsModel
        .find({ author: req.id })
        .populate("categories", "name")
        .populate("author", "fullname");
    }

    // res.json(articles);
    res.render("admin/articles", { articles, role: req.role });
  } catch (error) {
    next(error);
  }
};

const addArticlePage = async (req, res) => {
  const categories = await categoriesModel.find();

  res.render("admin/articles/create", {
    categories,
    role: req.role,
    errors: 0,
  });
};

const addArticle = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const categories = await categoriesModel.find();
    return res.render("admin/articles/create", {
      categories,
      role: req.role,
      errors: errors.array(),
    });
  }

  const { title, content, categories } = req.body;
  const image = req.file.filename;
  const author = req.id;
  try {
    await newsModel.create({ image, author, title, content, categories });
    res.redirect("/admin/article");
  } catch (error) {
    next(error);
  }
};

const updateArticlePage = async (req, res, next) => {
  const articleId = req.params.id;
  try {
    const article = await newsModel
      .findById(articleId)
      .populate("categories", "name")
      .populate("author", "fullname");

    if (!article) {
      return next(createError("Article Not Found", 404));
    }

    if (req.role == "user") {
      if (req.id != article.author._id) {
        return res.status(401).send("Unauthorized");
      }
    }
    const categories = await categoriesModel.find();
    res.render("admin/articles/update", {
      article,
      categories,
      role: req.role,
      errors: 0,
    });
  } catch (error) {
    next(error);
  }
};

const updateArticle = async (req, res, next) => {
  const articleId = req.params.id;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const categories = await categoriesModel.find();
    return res.render("admin/articles/update", {
      article: req.body,
      categories,
      role: req.role,
      errors: errors.array(),
    });
  }

  try {
    const { title, content, categories } = req.body;
    const article = await newsModel.findById(articleId);
    if (!article) return res.status(404).send("Article Not Found");

    if (req.role === "user") {
      if (req.id != article.author._id) {
        return res.status(401).send("Unauthorized");
      }
    }

    article.title = title;
    article.content = content;
    article.categories = categories;

    if (req.file) {
      if (req.file && article.image) {
        const oldImagePath = path.join("./public/uploads", article.image);
        fs.unlink(oldImagePath, (err) => {
          if (err) console.log("Failed to Delete Old Image : ", err);
        });
      }
      article.image = req.file.filename;
    }

    await article.save();
    res.redirect("/admin/article");
  } catch (error) {
    next(error);
  }
};

const deleteArticle = async (req, res, next) => {
  const articleId = req.params.id;
  try {
    const article = await newsModel.findById(articleId);
    if (!article) return res.status(404).send("Article Not Found");

    if (req.role === "user") {
      if (req.id != article.author._id) {
        return res.status(401).send("Unauthorized");
      }
    }

    if (article.image) {
      const oldImagePath = path.join("./public/uploads", article.image);
      fs.unlink(oldImagePath, (err) => {
        if (err) console.log("Failed to Delete Old Image : ", err);
      });
    }

    await article.deleteOne();
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};

export {
  allArticle,
  addArticlePage,
  addArticle,
  updateArticlePage,
  updateArticle,
  deleteArticle,
};
