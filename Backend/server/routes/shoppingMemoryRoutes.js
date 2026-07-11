import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    getMemory,

    addMemoryInteraction,

    refreshMemory

} from "../controllers/shoppingMemoryController.js";

const router = express.Router();

// ==========================================
// Get Shopping Memory
// GET /api/shopping-memory
// ==========================================

router.get(

    "/",

    authMiddleware,

    getMemory

);

// ==========================================
// Add Shopping Interaction
// POST /api/shopping-memory/interaction
// ==========================================

router.post(

    "/interaction",

    authMiddleware,

    addMemoryInteraction

);

// ==========================================
// Refresh Shopping Memory
// POST /api/shopping-memory/refresh
// ==========================================

router.post(

    "/refresh",

    authMiddleware,

    refreshMemory

);

export default router;
