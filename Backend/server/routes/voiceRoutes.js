import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    voiceText,
    voiceHistory,
    deleteVoiceHistory
} from "../controllers/voiceController.js";

const router = express.Router();

// ==========================================
// Voice Command
// POST /api/voice/text
// ==========================================

router.post(
    "/text",
    authMiddleware,
    voiceText
);

// ==========================================
// Voice History
// GET /api/voice/history
// ==========================================

router.get(
    "/history",
    authMiddleware,
    voiceHistory
);

// ==========================================
// Clear Voice History
// DELETE /api/voice/history
// ==========================================

router.delete(
    "/history",
    authMiddleware,
    deleteVoiceHistory
);

// ==========================================
// Export Router
// ==========================================

export default router;