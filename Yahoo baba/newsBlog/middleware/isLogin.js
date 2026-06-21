import jwt from "jsonwebtoken";

const isLogin = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.redirect("/admin/");
    }

    const tokenData = jwt.verify(token, process.env.JWT_SECRET);
    // console.log(tokenData);
    req.id = tokenData.id;
    req.role = tokenData.role;

    next();
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Unauthorized : Invalid or Expired Token" });
  }
};

export default isLogin;
