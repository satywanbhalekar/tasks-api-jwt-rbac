export function errorHandler(err, _req, res, _next) {
  console.error(err);

  // Duplicate key error (like email unique)
  if (err?.code === 11000) {
    return res.status(409).json({ success: false, message: "Duplicate key error", details: err.keyValue });
  }

  return res.status(500).json({ success: false, message: "Internal server error" });
}
