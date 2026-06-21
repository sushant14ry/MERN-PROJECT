import express from "express";
import studentData from "../models/student.model.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = express.Router();

// Uploaded Files Storage
const Storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    const fileName = Date.now() + path.extname(file.originalname);
    cb(null, fileName);
  },
});

// Uploaded Files Filters
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only Images are Allowed !"), false);
  }
};

// upload Images
const uploadImg = multer({
  storage: Storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
});

// Show All Students
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";
    const query = {
      $or: [{ fname: search }, { lname: search }],
    };
    const students = await studentData.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search Students

// Get a Single Student
router.get("/:id", async (req, res) => {
  try {
    const students = await studentData.findById(req.params.id);
    if (!students) {
      return res.status(404).json({ message: "Student Not Found" });
    }
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add New Student
router.post("/", uploadImg.single("profile_pic"), async (req, res) => {
  try {
    // const newStudent = await studentData.create(req.body);
    const student = new studentData(req.body);
    if (req.file) {
      student.profile_pic = req.file.filename;
    }
    const newStudent = await student.save();
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Update a  Student
router.put("/:id", uploadImg.single("profile_pic"), async (req, res) => {
  try {
    // Find Existing Students
    const existingStudent = await studentData.findById(req.params.id);
    if (!existingStudent) {
      if (req.file.filename) {
        const filePath = path.join("./uploads", req.file.filename);
        fs.unlink(filePath, (err) => {
          if (err) console.log("Failed to Delete Image : ", err);
        });
      }
      return res.status(404).json({ message: "Student not found" });
    }

    if (req.file) {
      if (existingStudent.profile_pic) {
        const OldImgPath = path.join("./uploads", existingStudent.profile_pic);
        fs.unlink(OldImgPath, (err) => {
          if (err) console.log("Failed to Delete Old Image : ", err);
        });
      }

      // Update New Image
      req.body.profile_pic = req.file.filename;
    }

    // Update student data
    const updstudents = await studentData.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    if (!updstudents) {
      return res.status(404).json({ message: "Student Not Found" });
    }
    res.json(updstudents);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Delete Students
router.delete("/:id", async (req, res) => {
  try {
    const delStudent = await studentData.findByIdAndDelete(req.params.id);
    if (!delStudent) {
      return res.status(404).json({ message: "Student Not Found" });
    }

    // Delete Images from upload folder
    if (delStudent.profile_pic) {
      const filePath = path.join("./uploads", delStudent.profile_pic);
      fs.unlink(filePath, (err) => {
        if (err) console.log("Failed to Delete : ", err);
      });
    }
    res.json({ message: "Student Deleted" });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

export default router;
