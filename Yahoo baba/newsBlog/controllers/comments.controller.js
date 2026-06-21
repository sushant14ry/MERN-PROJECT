import commentModel from "../models/comment.model.js";
import CreateError from "../utilities/erro_messag.js";
import { validationResult } from "express-validator";
import newsModel from "../models/news.model.js";

// All Comment Section Start
const AllComments = async (req, res, next) => {
  try {
    let comments;
    if (req.role === "admin") {
      comments = await commentModel
        .find()
        .populate("article", "title")
        .sort({ createdAt: -1 });
    } else {
      const news = await newsModel.find({ author: req.id });
      const newsId = news.map((news) => news._id);
      comments = await commentModel
        .find({ article: { $in: newsId } })
        .populate("article", "title")
        .sort({ createdAt: -1 });
    }

    // res.json({ comments });
    res.render("admin/comments", { comments, role: req.role });
  } catch (error) {
    next(error);
  }
};

// Update Status Section Start
const UpdateCommentStatus = async (req, res, next) => {
  try {
    const { id, status } = req.body;
    const comment = await commentModel.findByIdAndUpdate(req.params.id, {
      status: req.body.status,
    });
    if (!comment) {
      return next(CreateError(404, "Comment not found"));
    }

    res.json({ success: true, message: "Comment deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// Delete Status Section Start
const deleteCommentStatus = async (req, res, next) => {
  try {
    const comment = await commentModel.findByIdAndDelete(req.params.id);
    if (!comment) {
      return next(CreateError(404, "Comment not found"));
    }

    res.json({ success: true, message: "Comment deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export { AllComments, UpdateCommentStatus, deleteCommentStatus };
