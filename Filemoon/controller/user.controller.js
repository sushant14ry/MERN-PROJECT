const UserModel = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const path = require("path");

const SingUp = async (req, res) => {
  try {
    await UserModel.create(req.body);
    res.status(200).json({ message: "User Created Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const SingIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email: email });

    if (!user) {
      return res.status(404).json({ message: "User Does not Exists" });
    }

    const isLogin = bcrypt.compareSync(password, user.password);
    if (!isLogin) {
      return res.status(404).json({ message: "Invalid Credentials" });
    }

    // JWT TOkenization Start
    const payload = {
      email: user.email,
      mobile: user.mobile,
      fullname: user.fullname,
      id: user._id,
    };

    const token = await jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({ message: "Login Success", token: token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateImage = async (req, res) => {
  try {
    const { filename } = req.file;
    const user = await UserModel.findByIdAndUpdate(req.user.id, {
      image: filename,
    });

    if (!user) {
      return res.status(401).json({ message: "User Not Found" });
    }

    res.status(200).json({ image: user.image });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const fetchImage = async (req, res) => {
  try {
    const { image } = await UserModel.findById(req.user.id);

    if (!image) {
      return res.status(404).json({ message: "Image Not Found" });
    }
    const root = process.cwd();
    const file = path.join(root, "files", image);
    res.sendFile(file, (err) => {
      if (err) {
        res.status(404).json({ message: "File Not Found" });
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  SingUp,
  SingIn,
  updateImage,
  fetchImage,
};
