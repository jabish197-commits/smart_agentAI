import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

import {

    cheapestPrice,

    cheapestProducts,

    syncProductPrices

} from "../controllers/cheapestPriceController.js";

const router = express.Router();

// ==========================================
// Cheapest Products
// GET /api/cheapest-price
// ==========================================

router.get(

    "/",

    authMiddleware,

    cheapestProducts

);

// ==========================================
// Sync Product Market Prices
// POST /api/cheapest-price/sync
// ==========================================

router.post(

    "/sync",

    authMiddleware,

    adminMiddleware,

    syncProductPrices

);

// ==========================================
// Get Cheapest Price
// GET /api/cheapest-price/:productId
// ==========================================

router.get(

    "/:productId",

    authMiddleware,

    cheapestPrice

);

export default router;
