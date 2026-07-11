import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    aiSearch

} from "../controllers/aiSearchController.js";

const router = express.Router();

// ==========================================
// AI Search Products
// GET /api/ai-search
// ==========================================

router.get(

    "/",

    authMiddleware,

    aiSearch

);

export default router;
