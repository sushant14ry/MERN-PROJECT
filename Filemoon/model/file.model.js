const { Schema, model, default: mongoose } = require("mongoose");

const fileSchema = new Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    filename: {
      type: String,
      trim: true,
      required: true,
      lowrecase: true,
      required: true,
    },
    path: {
      type: String,
      trim: true,
      required: true,
      lowrecase: true,
      required: true,
    },
    type: {
      type: String,
      trim: true,
      lowrecase: true,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

const FileModel = model("File", fileSchema);
module.exports = FileModel;
