const jwt = require("jsonwebtoken");
require("dotenv").config();

function isAdmin(req, res, next) {
  const token = req.cookies.token;
  console.log("junaid lo",req.cookies)
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized junaid"
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    if (decoded.role !== "admin") {
      return res.status(403).json({
        message: "You do not have access to add new author."
      });
    }

    req.user = decoded; // optional but useful
    next(); // 🚀 request continue

  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token"
    });
  }
}

module.exports = isAdmin;