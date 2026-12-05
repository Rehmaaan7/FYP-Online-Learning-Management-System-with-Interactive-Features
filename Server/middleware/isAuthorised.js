import { User } from "../model/userModel.js"; 

export const adminOnly = async (req, res, next) => {
  try {
    if (!req.id) {
      return res.status(401).json({
        success: false,
        message: "Please log in first",
      });
    }

    const user = await User.findById(req.id).select("role");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admins only.",
      });
    }

    req.role = user.role;
    next();
  } catch (error) {
    console.error("Authorization error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to verify user permissions",
    });
  }
};