import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  userpsw: {
    type: String,
    required: true,
  },
});

const user = mongoose.model("user", userSchema);
export default user;
