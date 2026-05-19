const jwt = require("jsonwebtoken");
require("dotenv").config();

const isLogin = (req, res, next) => {
  const token = req.cookies.token;
  console.log("COOKIES:in login midlware", req.cookies);
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET_KEY);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid Token" });
  }
};

module.exports = isLogin