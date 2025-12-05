import { User } from "../model/user.model.js";
import bcrypt from "bcryptjs";
import config from "../config.js";
import jwt from "jsonwebtoken";

// 📝 User Signup
export const signup = async (req, res) => {
  const { FirstName, LastName, Email, password } = req.body;

  try {
    const existingUser = await User.findOne({ Email });
    if (existingUser) {
      return res.status(409).json({ error: "User already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      FirstName,
      LastName,
      Email,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({ message: "User signup succeeded." });
  } catch (error) {
    console.error("❌ Error in signup:", error.message || error);
    return res.status(500).json({ error: "Internal server error during signup." });
  }
};

// 🔐 User Login
export const login = async (req, res) => {
  const { Email, password } = req.body;

  try {
    const user = await User.findOne({ Email });
    const isValid = user && (await bcrypt.compare(password, user.password));

    if (!isValid) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    const token = jwt.sign({ id: user._id }, config.JWT_USER_PASSWORD, {
      expiresIn: "1d",
    });

    res.cookie("jwt", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
      expires: new Date(Date.now() + 86400000),
    });

    return res.status(200).json({
      message: "User login succeeded.",
      user: {
        id: user._id,
        FirstName: user.FirstName,
        LastName: user.LastName,
        Email: user.Email,
      },
      token,
    });
  } catch (error) {
    console.error("❌ Error in login:", error.message || error);
    return res.status(500).json({ error: "Internal server error during login." });
  }
};

// 🚪 User Logout
export const logout = (req, res) => {
  try {
    res.clearCookie("jwt", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
    });

    return res.status(200).json({ message: "User logged out successfully." });
  } catch (error) {
    console.error("❌ Error in logout:", error.message || error);
    return res.status(500).json({ error: "Internal server error during logout." });
  }
};