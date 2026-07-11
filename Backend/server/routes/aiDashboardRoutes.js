import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

import {

    aiDashboardOverview

} from "../controllers/aiDashboardController.js";

const router = express.Router();

// ==========================================
// AI Dashboard Overview
// GET /api/ai-dashboard/overview
// ==========================================

router.get(

    "/overview",

    authMiddleware,

    adminMiddleware,

    aiDashboardOverview

);

export default router;
