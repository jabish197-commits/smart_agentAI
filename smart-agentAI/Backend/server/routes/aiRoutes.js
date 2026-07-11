import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
    chatWithAI,
    compareProducts
} from "../controllers/aiController.js";

const router = express.Router();

// ==========================================
// AI Shopping Chat
// ==========================================
router.post(
    "/chat",
    authMiddleware,
    chatWithAI
);

// ==========================================
// AI Product Comparison
// ==========================================
router.post(
    "/compare",
    authMiddleware,
    compareProducts
);

export default router;