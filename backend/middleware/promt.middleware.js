import jwt from "jsonwebtoken";
import config from "../config.js"; // ✅ Make sure this path is correct

const usermiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // ✅ Validate Authorization header
  if (!authHeader || typeof authHeader !== "string" || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized: Missing or invalid token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, config.JWT_USER_PASSWORD);
    console.log("✅ Token decoded:", decoded);

    req.userId = decoded.id;
    next(); // ✅ Proceed only after successful verification
  } catch (error) {
    console.error("❌ Token verification failed:", error.message);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

export default usermiddleware;