import mongoose from "mongoose";
import userModel from "../models/user.model.js";
import newsModel from "../models/news.model.js";
import categoriesModel from "../models/categories.model.js";
import settingModel from "../models/setting.model.js";
import Comment from "../models/comment.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import { validationResult } from "express-validator";
import dotenv from "dotenv";
import user from "../models/user.model.js";
dotenv.config();

// User Login Controller
const loginpage = async (req, res) => {
  res.render("admin/login", { layout: false, errors: 0 });
};
const adminLogin = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render("admin/login", { layout: false, errors: errors.array() });
  }
  const { username, password } = req.body;
  try {
    const user = await userModel.findOne({ username });
    if (!user) {
      return (
        res
          .status(400)
          // .json({ message: "Username or Password is incorrect" });
          .send("Username or Password is incorrect")
      );
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .send({ message: "Username or Password is incorrect" });
    }
    const jwtData = { id: user._id, fulllname: user.fullname, role: user.role };
    const token = jwt.sign(jwtData, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.cookie("token", token, { httpOnly: true, maxAge: 60 * 60 * 1000 });
    res.redirect("/admin/dashboard");
  } catch (error) {
    next(error);
  }
};
const logoutPage = async (req, res) => {
  res.clearCookie("token");
  res.redirect("/admin/");
};
const dashboard = async (req, res, next) => {
  let articlesCount;
  if (req.role === "user") {
    articlesCount = await newsModel.countDocuments({ author: req.id });
  } else {
    articlesCount = await newsModel.countDocuments();
  }
  try {
    const categoriesCount = await categoriesModel.countDocuments();
    const usersCount = await userModel.countDocuments();
    const commentsCount = await Comment.countDocuments();

    res.render("admin/dashboard", {
      role: req.role,
      fullname: req.fullname,
      articlesCount,
      categoriesCount,
      usersCount,
      commentsCount,
    });
  } catch (error) {
    next(error);
  }
};

const settings = async (req, res, next) => {
  try {
    const setting = await settingModel.findOne();
    res.render("admin/settings", { setting, role: req.role });
  } catch (error) {
    next(error);
  }
};

const saveSettings = async (req, res) => {
  const { web_title, foot_desc } = req.body;
  const web_logo = req.file ? req.file.filename : null;
  try {
    const setting = await settingModel.findOne();

    if (!setting) {
      setting = new settingModel();
    }

    setting.web_title = web_title;
    setting.foot_desc = foot_desc;
    setting.web_logo = web_logo;

    // if (web_logo) {
    //   if (setting.web_logo) {
    //     const logoPath = `./public/uploads'/${setting.web_logo}`;
    //     if (fs.existsSync(logoPath)) {
    //       fs.unlinkSync(logoPath);
    //     }
    //     setting.web_logo = web_logo;
    //   }
    // }

    if (web_logo) {
      if (setting.web_logo) {
        const oldImagePath = path.join("./uploads", setting.web_logo);
        fs.unlink(oldImagePath, (err) => {
          if (err) console.log("Failed to Delete Old Image : ", err);
        });
        setting.web_logo = web_logo;
      }
    }

    await setting.save();
    res.redirect("/admin/settings");
  } catch (error) {
    next(error);
  }
};

// User Controller
const allUser = async (req, res) => {
  const users = await userModel.find();
  res.render("admin/users", { users, role: req.role });
};

const addUserPage = async (req, res) => {
  res.render("admin/users/create", { role: req.role, errors: 0 });
};

const addUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render("admin/users/create", {
      user: req.body,
      role: req.role,
      errors: errors.array(),
    });
  }

  const { fullname, username, password, role } = req.body;
  const newUser = new userModel({
    fullname,
    username,
    password,
    role,
  });
  const saveUser = await newUser.save();

  // res.json(saveUser);
  res.redirect("/admin/users");
};
const updateUserPage = async (req, res, next) => {
  const id = req.params.id;
  try {
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }
    res.render("admin/users/update", { user, role: req.role, errors: 0 });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  const id = req.params.id;

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render("admin/users/update", {
      user: req.body,
      role: req.role,
      errors: errors.array(),
    });
  }

  try {
    const { fullname, username, password, role } = req.body;
    const updateUser = await userModel.findByIdAndUpdate(
      id,
      {
        fullname,
        username,
        password: password ? await bcrypt.hash(password, 10) : undefined,
        role,
      },
      { new: true }
    );
    if (!updateUser) {
      return res.status(404).json({ message: "User Not Found" });
    }
    res.redirect("/admin/users");
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  const id = req.params.id;
  try {
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }

    const article = await newsModel.findOne({ author: id });
    if (article) {
      return res.status(400).json({
        success: false,
        message: "User is Associated with an Articles",
      });
    }
    await user.deleteOne();
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};

export {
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
};
