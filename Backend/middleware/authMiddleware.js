import jwt from "jsonwebtoken";
import User from "../models/User.js";

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Please log in to continue" });
  }

  try {
    const token = authHeader.slice(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "Your account could not be found. Please log in again" });
    }

    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ message: "Your session has expired. Please log in again" });
  }
};

export default authMiddleware;
