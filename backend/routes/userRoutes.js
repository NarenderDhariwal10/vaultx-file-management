// /routes/userRoutes.js
const express = require("express");
const { signup, login, getProfile, getAllUsers } = require("../controllers/userController");
const { authMiddleware, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

// Public
router.post("/signup", signup);
router.post("/login", login);

// Protected
router.get("/profile", authMiddleware, getProfile);

// Admin only
router.get("/all", authMiddleware, authorizeRoles("admin"), getAllUsers);

module.exports = router;
