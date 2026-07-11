import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    getMemory,

    saveMessage,

    getContext,

    updateSummary,

    getHistory,

    clearMemory

} from "../controllers/chatMemoryController.js";

const router = express.Router();

// ==========================================
// Get Chat Memory
// GET /api/chat-memory
// ==========================================

router.get(

    "/",

    authMiddleware,

    getMemory

);

// ==========================================
// Get Chat History
// GET /api/chat-memory/history
// ==========================================

router.get(

    "/history",

    authMiddleware,

    getHistory

);

// ==========================================
// Get Chat Context
// GET /api/chat-memory/context
// ==========================================

router.get(

    "/context",

    authMiddleware,

    getContext

);

// ==========================================
// Save Chat Message
// POST /api/chat-memory/message
// ==========================================

router.post(

    "/message",

    authMiddleware,

    saveMessage

);

// ==========================================
// Update Chat Summary
// POST /api/chat-memory/summary
// ==========================================

router.post(

    "/summary",

    authMiddleware,

    updateSummary

);

// ==========================================
// Clear Chat Memory
// DELETE /api/chat-memory
// ==========================================

router.delete(

    "/",

    authMiddleware,

    clearMemory

);

export default router;
