import UserModel from "../models/User.js";
import jwt from "jsonwebtoken";

// SIGNUP
export const signup = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered!" });

    const newUser = new UserModel({ fullname, email, password });
    await newUser.save();

    return res.status(201).json({ message: "Successfully signed up!" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userFound = await UserModel.findOne({ email });
    if (!userFound) return res.status(403).json({ message: "User not found!" });

    if (userFound.password !== password)
      return res.status(403).json({ message: "Password does not match!" });

    const payload = {
      id: userFound._id,
      fullname: userFound.fullname,
      email: userFound.email,
      role: userFound.role || "user",
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Send token in cookie with cross-origin support
    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: true,       // HTTPS required
      sameSite: "none",   // cross-origin allowed
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(200).json({ message: "Successfully logged in!", token });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET SESSION
export const getSession = async (req, res) => {
  try {
    return res.status(200).json(req.user);
  } catch (err) {
    return res.status(500).json({ message: "Failed to get session..." });
  }
};

// LOGOUT
export const logout = (req, res) => {
  try {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
    return res.status(200).json({ message: "Successfully logged out!" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
