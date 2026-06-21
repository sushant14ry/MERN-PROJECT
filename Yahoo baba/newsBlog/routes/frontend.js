import express from "express";
import {
  index,
  articlesByCategory,
  singleArticle,
  search,
  articlesByAuthor,
  addComment,
  Testing,
} from "../controllers/site.controller.js";
import loadCommonData from "../middleware/loadcommondata.js";
const router = express.Router();

router.use(loadCommonData);

// Frontend Page Routes
router.get("/", index);
router.get("/categories/:name", articlesByCategory);
router.get("/single/:id", singleArticle);
router.get("/search", search);
router.get("/author/:name", articlesByAuthor);
router.post("/single/:id/comment", addComment);

router.get("/testing", Testing);

// 404 Middleware
router.use((req, res, next) => {
  res.status(404).render("404", {
    message: "Page Not Found",
  });
});

// 500 Middleware
router.use((err, req, res, next) => {
  console.log(err.stack);
  const status = err.status || 500;

  res.status(status).render("errors", {
    message: err.message || "Something Went Wrong",
    status: status,
  });
});

export default router;
