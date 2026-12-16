const express = require("express");
const userRoutes = require("./routes/userRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// Built-in middleware to parse incoming JSON request bodies
app.use(express.json());

// Root health-check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend API is running successfully",
  });
});

// Mount user management routes at /api/users
app.use("/api/users", userRoutes);

// Handle undefined routes (404 Not Found)
app.use(notFoundHandler);

// Centralized error-handling middleware (must be registered last)
app.use(errorHandler);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
