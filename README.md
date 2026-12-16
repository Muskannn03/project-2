# User Management REST API

A simple, beginner-friendly RESTful backend API built with **Node.js** and **Express.js** for managing users using an in-memory data store.

## Folder Structure

```
.
├── controllers/
│   └── userController.js   # Request handling and business logic for users
├── data/
│   └── users.js            # In-memory array storing user records
├── middleware/
│   ├── errorHandler.js     # 404 handler and centralized error-handling middleware
│   └── validateUser.js     # Input validation for name, email, and age
├── routes/
│   └── userRoutes.js       # Express router defining /api/users endpoints
├── package.json            # Project metadata and dependencies
├── server.js               # Express app setup and server entry point
└── README.md               # Project documentation
```

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```
   The server will start on `http://localhost:3000` (or the port specified in `process.env.PORT`).

---

## API Documentation

Base URL: `http://localhost:3000/api/users`

### 1. Get All Users

- **Endpoint:** `GET /api/users`
- **Description:** Retrieves a list of all users.
- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "count": 2,
    "data": [
      {
        "id": 1,
        "name": "Aarav Sharma",
        "email": "aarav.sharma@example.com",
        "age": 24
      },
      {
        "id": 2,
        "name": "Priya Patel",
        "email": "priya.patel@example.com",
        "age": 27
      }
    ]
  }
  ```

### 2. Get User by ID

- **Endpoint:** `GET /api/users/:id`
- **Description:** Retrieves a single user by their numeric ID.
- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "name": "Aarav Sharma",
      "email": "aarav.sharma@example.com",
      "age": 24
    }
  }
  ```
- **Error Response (`404 Not Found`):**
  ```json
  {
    "success": false,
    "message": "User with ID 99 not found."
  }
  ```
- **Error Response (`400 Bad Request` - Invalid ID):**
  ```json
  {
    "success": false,
    "message": "Invalid user ID. Please provide a positive integer."
  }
  ```

### 3. Create a New User

- **Endpoint:** `POST /api/users`
- **Description:** Creates a new user after validating `name`, `email`, and `age`, and checking for duplicate emails.
- **Request Body (`application/json`):**
  ```json
  {
    "name": "Rohan Verma",
    "email": "rohan.verma@example.com",
    "age": 22
  }
  ```
- **Success Response (`201 Created`):**
  ```json
  {
    "success": true,
    "message": "User created successfully.",
    "data": {
      "id": 3,
      "name": "Rohan Verma",
      "email": "rohan.verma@example.com",
      "age": 22
    }
  }
  ```
- **Error Response (`400 Bad Request` - Validation Error):**
  ```json
  {
    "success": false,
    "message": "Validation failed",
    "errors": [
      "A valid email address is required.",
      "Age is required and must be an integer between 1 and 150."
    ]
  }
  ```
- **Error Response (`400 Bad Request` - Duplicate Email):**
  ```json
  {
    "success": false,
    "message": "A user with this email address already exists."
  }
  ```

### 4. Undefined Routes

- **Error Response (`404 Not Found`):**
  ```json
  {
    "success": false,
    "message": "Route not found: GET /api/unknown"
  }
  ```

---

## Testing with Postman

1. Open **Postman** and create a new collection (e.g., `User Management API`).
2. Test `GET http://localhost:3000/api/users` to view initial users.
3. Test `GET http://localhost:3000/api/users/1` to view a specific user, and `GET http://localhost:3000/api/users/999` to verify `404 Not Found`.
4. Test `POST http://localhost:3000/api/users` with `Body -> raw -> JSON` to create a user (`201 Created`), then send the same email again to verify duplicate email rejection (`400 Bad Request`).
