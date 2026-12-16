const users = require("../data/users");

// GET /api/users - Retrieve all users
const getAllUsers = (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/users/:id - Retrieve a single user by ID
const getUserById = (req, res, next) => {
  try {
    const userId = parseInt(req.params.id, 10);

    // Check if the provided ID is a valid positive number
    if (isNaN(userId) || userId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID. Please provide a positive integer.",
      });
    }

    const user = users.find((u) => u.id === userId);

    // Return 404 if user is not found
    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User with ID ${userId} not found.`,
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/users - Create a new user
const createUser = (req, res, next) => {
  try {
    const { name, email, age } = req.body;

    // Prevent duplicate email addresses (case-insensitive)
    const existingUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "A user with this email address already exists.",
      });
    }

    // Generate a new incremental ID
    const newId =
      users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;

    const newUser = {
      id: newId,
      name,
      email,
      age,
    };

    users.push(newUser);

    res.status(201).json({
      success: true,
      message: "User created successfully.",
      data: newUser,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
};
