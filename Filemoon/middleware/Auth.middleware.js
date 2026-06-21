const jwt = require("jsonwebtoken");

const AuthMiddleware = async (req, res, next) => {
  try {
    const { authorization } = req.headers;

    // 1. Checking Authorization key is Exist or Not
    if (!authorization) {
      return res.status(401).json({ message: "Invalid Request" });
    }

    // 2. Checking Token type is Bearer or Not
    const [type, token] = authorization.split(" ");
    if (type !== "Bearer") {
      return res.status(401).json({ message: "Invalid Request" });
    }

    // 3. Verifying token with secret and injecting user payload to req object
    const user = await jwt.verify(token, process.env.JWT_SECRET);
    req.user = user;

    // Forwarding Request to Controller
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid Request" });
  }
};

module.exports = AuthMiddleware;
