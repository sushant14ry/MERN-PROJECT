import mongoose from "mongoose";
import slugify from "slugify";

const categoriesSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  timestamps: {
    type: Date,
    default: Date.now,
  },
});

categoriesSchema.pre("validate", function (next) {
  this.slug = slugify(this.name, { lower: true });
  next();
});

const categories = mongoose.model("categories", categoriesSchema);
export default categories;
