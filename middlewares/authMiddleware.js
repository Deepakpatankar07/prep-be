import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token) {
      res.status(400).json({
        message: "Unauthorized ,No token available",
      });
      return;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded.userId;

    next();
  } catch (error) {
    console.error("Auth middleware error: ", error);
    res.status(401).json({ message: "Not authorized, token failed" });
  }
};

export default authMiddleware
