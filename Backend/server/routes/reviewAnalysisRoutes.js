import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    analyzeReviews

} from "../controllers/reviewAnalysisController.js";

const router = express.Router();

// ==========================================
// Analyze Product Reviews
// GET /api/review-analysis/:productId
// ==========================================

router.get(

    "/:productId",

    authMiddleware,

    analyzeReviews

);

export default router;
