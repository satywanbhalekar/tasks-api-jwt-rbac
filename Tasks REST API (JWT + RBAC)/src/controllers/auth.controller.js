import { User } from "../models/User.js";
import { signToken } from "../utils/jwt.js";

export async function register(req, res) {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(409).json({ success: false, message: "Email already registered" });
  }

  const user = await User.create({ name, email, password });

  const token = signToken({ userId: user._id.toString(), role: user.role, email: user.email });
  return res.status(201).json({
    success: true,
    message: "Registered",
    data: { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } },
  });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  const match = await user.comparePassword(password);
  if (!match) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  const token = signToken({ userId: user._id.toString(), role: user.role, email: user.email });
  return res.status(200).json({
    success: true,
    message: "Logged in",
    data: { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } },
  });
}


