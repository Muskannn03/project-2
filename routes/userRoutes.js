const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  createUser,
} = require("../controllers/userController");
const validateUser = require("../middleware/validateUser");

// Route: GET /api/users - Retrieve all users
router.get("/", getAllUsers);

// Route: GET /api/users/:id - Retrieve a particular user by ID
router.get("/:id", getUserById);

// Route: POST /api/users - Create a new user (with input validation)
router.post("/", validateUser, createUser);

module.exports = router;
