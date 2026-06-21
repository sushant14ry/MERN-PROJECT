const { Schema, model } = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new Schema(
  {
    fullname: {
      type: String,
      trim: true,
      required: true,
      lowercase: true,
    },
    email: {
      type: String,
      trim: true,
      required: true,
      match: [
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
        "Invalid Email",
      ],
    },
    mobile: {
      type: String,
      trim: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  const mobileExists = await this.constructor.findOne({ mobile: this.mobile });
  if (mobileExists) {
    throw new Error("Mobile number already exists");
  }

  const emailExists = await this.constructor.findOne({ email: this.email });
  if (emailExists) {
    throw new Error("Email already exists");
  }
});

userSchema.pre("save", async function () {
  const encryptPassword = await bcrypt.hash(this.password.toString(), 12);
  this.password = encryptPassword;
});

const UserModel = model("User", userSchema);
module.exports = UserModel;
