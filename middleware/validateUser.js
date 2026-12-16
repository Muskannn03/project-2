// Middleware to validate user input when creating a new user
const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;
  const errors = [];

  // Validate name: must be a non-empty string
  if (!name || typeof name !== "string" || name.trim().length === 0) {
    errors.push("Name is required and must be a non-empty string.");
  }

  // Validate email: must be a valid email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
    errors.push("A valid email address is required.");
  }

  // Validate age: must be a positive integer
  if (
    age === undefined ||
    age === null ||
    typeof age !== "number" ||
    !Number.isInteger(age) ||
    age < 1 ||
    age > 150
  ) {
    errors.push("Age is required and must be an integer between 1 and 150.");
  }

  // If any validation errors exist, return 400 Bad Request
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  // Sanitize string fields before passing to the controller
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();

  next();
};

module.exports = validateUser;
