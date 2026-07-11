import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    registerUser,

    loginUser,

    getProfile,

    updateProfile,

    changePassword,

    deleteAccount

} from "../controllers/userController.js";

const router = express.Router();

// ==========================================
// Authentication
// ==========================================

// Register User
// POST /api/user/register

router.post("/register", registerUser);

// Login User
// POST /api/user/login

router.post("/login", loginUser);

// ==========================================
// User Profile
// ==========================================

// Get Profile
// GET /api/user/profile

router.get(

    "/profile",

    authMiddleware,

    getProfile

);

// Update Profile
// PUT /api/user/profile

router.put(

    "/profile",

    authMiddleware,

    updateProfile

);

// ==========================================
// Password
// ==========================================

// Change Password
// PUT /api/user/change-password

router.put(

    "/change-password",

    authMiddleware,

    changePassword

);

// ==========================================
// Delete Account
// ==========================================

// DELETE /api/user/delete

router.delete(

    "/delete",

    authMiddleware,

    deleteAccount

);

export default router;