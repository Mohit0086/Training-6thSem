import { User } from "../model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// API - /api/user/register
export const register = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.json({ message: "All fields required", status: false });
  }

  let checkData = await User.findOne({ email });
  if (!checkData) {
    let hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ username, email, password: hashedPassword });
    return res.json({ message: "User registered successfully", status: true });
  } else {
    return res.json({ message: "User already exists", status: false });
  }
};

// API - /api/user/login
export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ message: "All fields required", status: false });
  }

  let findUser = await User.findOne({ email });
  if (!findUser) {
    return res.json({ message: "User not found", status: false });
  }

  let isMatch = await bcrypt.compare(password, findUser.password);
  if (!isMatch) {
    return res.json({ message: "Invalid credentials", status: false });
  }

  let token = jwt.sign({ userId: findUser._id }, process.env.SECRET_KEY);
  return res.json({ message: "Login successful", token, status: true });
};