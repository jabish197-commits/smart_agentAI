import express from "express";

import {

    aiSimilarProducts

} from "../controllers/similarProductController.js";

const router = express.Router();

// ==========================================
// AI Similar Products
// GET /api/similar-products/:productId
// ==========================================

router.get(

    "/:productId",

    aiSimilarProducts

);

export default router;
