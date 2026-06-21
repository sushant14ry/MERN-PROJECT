import mongoose from "mongoose";
import categoriesModel from "../models/categories.model.js";
import newsModel from "../models/news.model.js";
import userModel from "../models/user.model.js";
import CommentModel from "../models/comment.model.js";
import paginate from "../utilities/paginate.js";
import CreateError from "../utilities/erro_messag.js";

// Index Page Section Start
const index = async (req, res) => {
  // const news = await newsModel
  //   .find()
  //   .sort({ createdAt: -1 })
  //   .populate("author", "fullname")
  //   .populate("categories", { name: 1, slug: 1 });

  const paginatedNews = await paginate(newsModel, {}, req.query, {
    populate: [
      { path: "author", select: "fullname" },
      { path: "categories", select: "name slug" },
    ],
    sort: "-createdAt",
  });

  // res.json({ paginatedNews });
  // res.json({ news, categories, setting, latestNews });
  res.render("index", { paginatedNews, query: req.query });
};

// Categories Section Start
const articlesByCategory = async (req, res, next) => {
  const category = await categoriesModel.findOne({ slug: req.params.name });
  if (!category) {
    return next(CreateError("Categories Not Found", 404));
  }

  // const news = await newsModel
  //   .find({ categories: category._id })
  //   .sort({ createdAt: -1 })
  //   .populate("author", "fullname")
  //   .populate("categories", { name: 1, slug: 1 });

  const paginatedNews = await paginate(
    newsModel,
    { categories: category._id },
    req.query,
    {
      populate: [
        { path: "author", select: "fullname" },
        { path: "categories", select: "name slug" },
      ],
      sort: "createdAt",
    }
  );

  res.render("category", { paginatedNews, category, query: req.query });
};

// Single Page Section Start
const singleArticle = async (req, res, next) => {
  const Singlenews = await newsModel
    .findById(req.params.id)
    .sort({ createdAt: -1 })
    .populate("author", "fullname")
    .populate("categories", { name: 1, slug: 1 });

  if (!Singlenews) return next(CreateError("Article Not Found", 404));

  // Get All comments for this Article
  const comments = await CommentModel.find({
    article: req.params.id,
    status: "approved",
  }).sort("-createdAt");

  // res.json({ Singlenews, comments });
  res.render("single", { Singlenews, comments });
};

// Search Section Start
const search = async (req, res) => {
  const searchQuery = req.query.search;
  // const news = await newsModel
  //   .find({
  //     $or: [
  //       { title: { $regex: searchQuery, $options: "i" } },
  //       { content: { $regex: searchQuery, $options: "i" } },
  //     ],
  //   })
  //   .sort({ createdAt: -1 })
  //   .populate("author", "fullname")
  //   .populate("categories", { name: 1, slug: 1 });

  const paginatedNews = await paginate(
    newsModel,
    {
      $or: [
        { title: { $regex: searchQuery, $options: "i" } },
        { content: { $regex: searchQuery, $options: "i" } },
      ],
    },
    req.query,
    {
      populate: [
        { path: "author", select: "fullname" },
        { path: "categories", select: "name slug" },
      ],
      sort: "createdAt",
    }
  );

  res.render("search", { paginatedNews, searchQuery, query: req.query });
};

// Author Section Start
const articlesByAuthor = async (req, res, next) => {
  const author = await userModel.findOne({ _id: req.params.name });
  if (!author) return next(CreateError("Author Not Found", 404));

  // const news = await newsModel
  //   .find({ author: req.params.name })
  //   .sort({ createdAt: -1 })
  //   .populate("author", "fullname")
  //   .populate("categories", { name: 1, slug: 1 });

  const paginatedNews = await paginate(
    newsModel,
    { author: req.params.name },
    req.query,
    {
      populate: [
        { path: "author", select: "fullname" },
        { path: "categories", select: "name slug" },
      ],
      sort: "createdAt",
    }
  );

  res.render("author", { paginatedNews, author, query: req.query });
};

// Add Comment Section Start
const addComment = async (req, res, next) => {
  try {
    const { name, email, content } = req.body;
    const comment = new CommentModel({
      name,
      email,
      content,
      article: req.params.id,
    });

    await comment.save();
    res.redirect(`/single/${req.params.id}`);
  } catch (error) {
    return next(CreateError("Error Adding Comment !", 500));
  }
};

const Testing = async (req, res) => {
  // res.send("This is long String".repeat(50000));
  const news = await newsModel.find();
  res.json({ news });
};

export {
  index,
  articlesByCategory,
  singleArticle,
  search,
  articlesByAuthor,
  addComment,
  Testing,
};
