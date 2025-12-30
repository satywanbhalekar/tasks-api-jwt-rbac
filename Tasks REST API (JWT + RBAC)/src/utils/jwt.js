import jwt from "jsonwebtoken";
import dotenv from "dotenv";

// Ensure environment variables are available when signing/verifying tokens
dotenv.config();

export function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "30m" });
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}


