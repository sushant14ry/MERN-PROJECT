import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  fname: {
    type: String,
    require: true,
  },
  lname: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
  },
  phone: {
    type: String,
    require: true,
  },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
    require: true,
  },
  profile_pic: {
    type: String,
  },
});

const studentData = mongoose.model("student", StudentSchema);
export default studentData;
