import mongoose from "mongoose";

const SettingSchema = new mongoose.Schema({
  web_title: {
    type: String,
    required: true,
  },
  web_logo: {
    type: String,
  },
  foot_desc: {
    type: String,
    required: true,
  },
});

const setting = mongoose.model("setting", SettingSchema);

export default setting;
