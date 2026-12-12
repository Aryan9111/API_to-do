export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  // Invalid JSON sent to express.json()
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body."
    });
  }

  // Mongoose schema validation errors
  if (err.name === "ValidationError") {
    const details = Object.values(err.errors).map((item) => item.message);
    return res.status(400).json({
      success: false,
      message: "Task validation failed.",
      errors: details
    });
  }

  // Invalid MongoDB ObjectId cast
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID format."
    });
  }

  console.error(err);
  return res.status(500).json({
    success: false,
    message: "Internal server error. Please try again later."
  });
}
