import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();


// Middleware to authenticate user using JWT token from cookies
const userAuth = (req, res, next) => {
  const { token } = req.cookies;
  if (!token) {
    return res.json({
      success: false,
      message: "Not Authorized . login first",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.id) {
      // Make sure req.body always exists
      if (!req.body) req.body = {};
      req.body.userId = decoded.id;
    } else {
      return res.json({
        success: false,
        message: "Not Authorized . login first",
      });
    }

    next();
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export default userAuth;
