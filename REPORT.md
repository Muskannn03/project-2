# Project 2: Backend API Development — Test Report

**Project:** User Management REST API  
**Technology Stack:** Node.js, Express.js, JavaScript, Postman  

---

## Postman API Test Results

### 1. Get All Users (`GET /api/users`)
- **Status:** `200 OK`
- **Result:** Successfully retrieved all users from the in-memory store.

![GET /api/users](screenshots/get-all-users.png)

---

### 2. Get User by ID (`GET /api/users/1`)
- **Status:** `200 OK`
- **Result:** Successfully retrieved the user with ID `1`.

![GET /api/users/1](screenshots/get-user-by-id.png)

---

### 3. Get Non-Existent User (`GET /api/users/999`)
- **Status:** `404 Not Found`
- **Result:** Returned `"User with ID 999 not found."`.

![GET /api/users/999](screenshots/get-user-not-found.png)

---

### 4. Get User with Invalid ID (`GET /api/users/abc`)
- **Status:** `400 Bad Request`
- **Result:** Returned `"Invalid user ID. Please provide a positive integer."`.

![GET /api/users/abc](screenshots/get-user-invalid-id.png)

---

### 5. Create a New User (`POST /api/users`)
- **Status:** `201 Created`
- **Result:** Successfully validated input and created a new user (`id: 4`).

![POST /api/users](screenshots/post-create-user.png)
