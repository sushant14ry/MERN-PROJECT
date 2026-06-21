import express from "express";
import upload from "../middleware/multer.js";
import {
  loginValidation,
  UserValidation,
  UserUpdateValidation,
  CategoriesValidation,
  ArticleValidation,
} from "../middleware/validation.js";

import {
  allArticle,
  addArticlePage,
  addArticle,
  updateArticlePage,
  updateArticle,
  deleteArticle,
} from "../controllers/article.controller.js";
import {
  allCategory,
  addCategoryPage,
  addCategory,
  updateCategoryPage,
  updateCategory,
  deleteCategory,
} from "../controllers/catgories.controller.js";
import {
  loginpage,
  adminLogin,
  logoutPage,
  dashboard,
  settings,
  saveSettings,
  allUser,
  addUserPage,
  addUser,
  updateUserPage,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";
import {
  AllComments,
  UpdateCommentStatus,
  deleteCommentStatus,
} from "../controllers/comments.controller.js";
import isLogin from "../middleware/isLogin.js";
import isAdmin from "../middleware/isAdmin.js";
import categories from "../models/categories.model.js";
import user from "../models/user.model.js";

const router = express.Router();

// Login Routes
router.get("/", loginpage);
router.post("/index", loginValidation, adminLogin);
router.get("/logout", logoutPage);
router.get("/dashboard", isLogin, dashboard);
router.get("/settings", isLogin, isAdmin, settings);
router.post(
  "/save-settings",
  isLogin,
  isAdmin,
  upload.single("web_logo"),
  saveSettings
);

// ============ User Crud Routes =============
router.get("/users", isLogin, isAdmin, allUser);
router.get("/add-user", isLogin, isAdmin, addUserPage);
router.post("/add-user", isLogin, isAdmin, UserValidation, addUser);

router.get("/update-user/:id", isLogin, isAdmin, updateUserPage);
router.post(
  "/update-user/:id",
  isLogin,
  isAdmin,
  UserUpdateValidation,
  updateUser
);
router.delete("/delete-user/:id", isLogin, isAdmin, deleteUser);

// ============= Categrory Crud Routes =============
router.get("/categories", isLogin, isAdmin, allCategory);
router.get("/add-categories", isLogin, isAdmin, addCategoryPage);
router.post(
  "/add-categories",
  isLogin,
  isAdmin,
  CategoriesValidation,
  addCategory
);

router.get("/update-categories/:id", isLogin, isAdmin, updateCategoryPage);
router.post(
  "/update-categories/:id",
  isLogin,
  isAdmin,
  CategoriesValidation,
  updateCategory
);
router.delete("/delete-categories/:id", isLogin, isAdmin, deleteCategory);

// ============= News Crud Routes =============
router.get("/article", isLogin, allArticle);
router.get("/add-article", isLogin, addArticlePage);
router.post(
  "/add-article",
  isLogin,
  upload.single("image"),
  ArticleValidation,
  addArticle
);

router.get("/update-article/:id", isLogin, updateArticlePage);
router.post(
  "/update-article/:id",
  isLogin,
  upload.single("image"),
  ArticleValidation,
  updateArticle
);
router.delete("/delete-article/:id", isLogin, deleteArticle);

// ============= Comment Routes =============
router.get("/comments", isLogin, AllComments);
router.put("/update-comments-status/:id", isLogin, UpdateCommentStatus);
router.delete("/delete-comments-status/:id", isLogin, deleteCommentStatus);

// ============= 404 Page Not Found Error Handling Middleware =============
router.use(isLogin, (req, res, next) => {
  res.status(404).render("admin/404", {
    message: "Page Not Found",
    role: req.role,
  });
});

// ============= 500 Server Error Handling Middleware =============
router.use(isLogin, (err, req, res) => {
  console.log(err.stack);
  const status = err.status || 500;
  switch (status) {
    case 401:
      res.status(status).render("admin/401", {
        message: "Unauthorized !",
        role: req.role,
      });
      break;
    case 404:
      res.status(status).render("admin/404", {
        message: "Page Not Found !",
        role: req.role,
      });
      break;
    case 500:
      res.status(status).render("admin/500", {
        message: err.message || "Something Went Wrong !",
        role: req.role,
      });
      break;
    default:
      res.status(status).render("admin/404", {
        message: "Page Not Found !",
        role: req.role,
      });
      break;
  }
  res.status(status).render(view, {
    message: err.message || "Something Went Wrong !",
    role: req.role,
  });
});

// // ============= 500 Server Error Handling Middleware =============
// router.use(isLogin, (err, req, res, next) => {
//   console.log(err.stack);
//   res.status(500).render("admin/500", {
//     message: err.message || "Internal Server Error",
//     role: req.role,
//   });
// });

export default router;
