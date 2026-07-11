import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    predictPrice,
    getProductPrediction,
    getProductPriceHistory
} from "../controllers/pricePredictionController.js";

const router = express.Router();

// ==========================================
// Generate AI Price Prediction
// POST /api/price-prediction/predict
// ==========================================

router.post(
    "/predict",
    authMiddleware,
    predictPrice
);

// ==========================================
// Get Product Prediction
// GET /api/price-prediction/:productId
// ==========================================

router.get(
    "/:productId",
    authMiddleware,
    getProductPrediction
);

// ==========================================
// Get Product Price History
// GET /api/price-prediction/history/:productId
// ==========================================

router.get(
    "/history/:productId",
    authMiddleware,
    getProductPriceHistory
);

export default router;