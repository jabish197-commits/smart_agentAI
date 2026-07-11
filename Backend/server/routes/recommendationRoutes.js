import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    trendingProducts,

    bestDeals,

    similarProducts,

    budgetRecommendation

} from "../controllers/recommendationController.js";

const router = express.Router();

// ==========================================
// Trending Products
// ==========================================
router.get(

    "/trending",

    trendingProducts

);

// ==========================================
// Best Deals
// ==========================================
router.get(

    "/deals",

    bestDeals

);

// ==========================================
// Similar Products
// ==========================================
router.get(

    "/similar/:productId",

    similarProducts

);

// ==========================================
// Budget Recommendation
// ==========================================
router.post(

    "/budget",

    authMiddleware,

    budgetRecommendation

);

export default router;