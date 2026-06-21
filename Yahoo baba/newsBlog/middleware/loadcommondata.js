import newsModel from "../models/news.model.js";
import categoriesModel from "../models/categories.model.js";
import settingModel from "../models/setting.model.js";
import NodeCache from "node-cache";

const cache = new NodeCache();

const loadCommonData = async (req, res, next) => {
  try {
    // Set Cache Section Start
    var categories = cache.get("categoriesCache");
    var latestNews = cache.get("latestNewsCache");
    var setting = cache.get("settingCache");

    if (!latestNews && !categories && !setting) {
      // Setting section
      setting = await settingModel.findOne().lean();
      if (!setting) return res.status(404).send("Setting Not Found");

      // Show Recent News
      latestNews = await newsModel
        .find()
        .populate("author", "fullname")
        .populate("categories", { name: 1, slug: 1 })
        .sort({ createdAt: -1 })
        .limit(5)
        .lean();

      const categoryInUse = await newsModel.distinct("categories");
      categories = await categoriesModel
        .find({
          _id: { $in: categoryInUse },
        })
        .lean();

      cache.set("settingCache", setting, 3600);
      cache.set("latestNewsCache", latestNews, 3600);
      cache.set("categoriesCache", categories, 3600);
    }

    res.locals.setting = setting;
    res.locals.latestNews = latestNews;
    res.locals.categories = categories;

    next();
  } catch (error) {
    next(error);
  }
};

export default loadCommonData;
