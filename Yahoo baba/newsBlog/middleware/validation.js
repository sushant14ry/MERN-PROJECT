import { body } from "express-validator";

const loginValidation = [
  body("username")
    .trim()
    .notEmpty()
    .matches(/^[a-zA-Z0-9_]{5,10}$/)
    .withMessage("Username is Required")
    .isLength({ min: 5, max: 10 })
    .withMessage("User name must be between 5 and 10 characters"),

  body("password")
    .trim()
    .notEmpty()
    .matches(/^[a-zA-Z0-9_]{4,10}$/)
    .withMessage("Password is Required")
    .isLength({ min: 4, max: 15 })
    .withMessage("Password Length must be between 4 and 10 characters"),
];

const UserValidation = [
  body("fullname")
    .trim()
    .notEmpty()
    .withMessage("Full Name is Required")
    .isLength({
      min: 5,
      max: 15,
    })
    .withMessage("Full Name must be between 5 and 15 characters"),

  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username is Required")
    .isLength({ min: 5, max: 10 })
    .withMessage("User name must be between 5 and 10 characters"),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is Required")
    .isLength({ min: 4, max: 15 })
    .withMessage("Password Length must be between 4 and 10 characters"),

  body("role")
    .trim()
    .notEmpty()
    .withMessage("Role is Required")
    .isIn(["user", "admin"])
    .withMessage("Role must be user or admin"),
];

const UserUpdateValidation = [
  body("fullname")
    .isLength({
      min: 5,
      max: 15,
    })
    .withMessage("Full Name must be between 5 and 15 characters"),

  body("password")
    .optional({ checkFalsy: true })
    .isLength({ min: 5, max: 15 })
    .withMessage("Password Length must be between 5 and 10 characters"),
  ,
  body("role")
    .trim()
    .notEmpty()
    .withMessage("Role is Required")
    .isIn(["user", "admin"])
    .withMessage("Role must be user or admin"),
];

const CategoriesValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Categories Name is Required")
    .isLength({ min: 5, max: 20 })
    .withMessage("Categories Length must be between 5 and 20 characters"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is Required")
    .isLength({ min: 5, max: 40 })
    .withMessage("Description must be between 5 and 40 characters"),
];

const ArticleValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is Required")
    .isLength({ min: 5, max: 100 })
    .withMessage("Title must be between 5 and 100 characters"),

  body("content")
    .trim()
    .notEmpty()
    .withMessage("Content is Required")
    .isLength({ min: 10, max: 1000000 })
    .withMessage("Content must be between 10 and 10000000 characters"),

  body("categories").trim().notEmpty().withMessage("Categories is Required"),
];

export {
  loginValidation,
  UserValidation,
  UserUpdateValidation,
  CategoriesValidation,
  ArticleValidation,
};
