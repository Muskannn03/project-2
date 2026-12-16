// Middleware to handle requests to undefined routes (404 Not Found)
const notFoundHandler = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

// Centralized error-handling middleware
// Express recognizes error-handling middleware by its 4 parameters: (err, req, res, next)
const errorHandler = (err, req, res, next) => {
  // Handle malformed JSON in request body
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload in request body.",
    });
  }

  const statusCode = err.statusCode || 500;
  const message =
    statusCode === 500 ? "Internal Server Error" : err.message;

  // Log unexpected server errors for debugging
  if (statusCode === 500) {
    console.error("Unexpected Error:", err.stack || err.message);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
