import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
    changeUserStatus,
    getAdminDashboard
} from "../controllers/adminController.js";

const router = express.Router();

// ==========================================
// Admin Dashboard
// GET /api/admin/dashboard
// ==========================================

router.get(
    "/dashboard",
    authMiddleware,
    adminMiddleware,
    getAdminDashboard
);

// ==========================================
// Update User Status
// PATCH /api/admin/users/:userId/status
// ==========================================

router.patch(
    "/users/:userId/status",
    authMiddleware,
    adminMiddleware,
    changeUserStatus
);

export default router;
