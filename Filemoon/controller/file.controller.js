const FileModel = require("../model/file.model");
const fs = require("fs");
const path = require("path");

const getType = (type) => {
  const ext = type.split("/").pop();

  if (ext === "application/x-msdownload") {
    return "application/exe";
  }
  return type;
};

const createFile = async (req, res) => {
  try {
    const { filename } = req.body;
    const file = req.file;
    const payload = {
      path: file.destination + file.filename,
      filename: filename,
      type: getType(file.mimetype),
      size: file.size,
      user: req.user.id,
    };

    const newFile = await FileModel.create(payload);
    res.status(200).json(newFile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const fetchFiles = async (req, res) => {
  try {
    const { limit } = req.query;
    const files = await FileModel.find({ user: req.user.id })
      .sort({
        createdAt: -1,
      })
      .limit(limit);
    res.status(200).json(files);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteFile = async (req, res) => {
  const { id } = req.params;
  const file = await FileModel.findByIdAndDelete(id);

  if (!file) {
    return res.status(404).json({ message: "File Not Found" });
  }

  fs.unlinkSync(file.path);
  res.status(200).json(file);
};

const downloadFiles = async (req, res) => {
  try {
    const { id } = req.params;

    const file = await FileModel.findById(id);
    const ext = file.type.split("/").pop();

    if (!file) {
      return res.status(404).json({ message: "File Not Found" });
    }

    const root = process.cwd();
    const filepath = path.join(root, file.path);

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=${file.filename}.${ext}`,
    );
    res.sendFile(filepath, (err) => {
      if (err) {
        throw new Error("Failed to Download File");
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  createFile,
  fetchFiles,
  deleteFile,
  downloadFiles,
};
