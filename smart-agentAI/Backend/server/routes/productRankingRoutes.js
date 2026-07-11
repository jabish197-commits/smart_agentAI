import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    rankedProducts

} from "../controllers/productRankingController.js";

const router = express.Router();

// ==========================================
// Rank Products
// GET /api/product-ranking
// ==========================================

router.get(

    "/",

    authMiddleware,

    rankedProducts

);

export default router;
