import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    recognizeVoice
} from "../controllers/voiceRecognitionController.js";

const router = express.Router();

// ==========================================
// Recognize Voice
// POST /api/voice-recognition
// ==========================================

router.post(
    "/",
    authMiddleware,
    recognizeVoice
);

// ==========================================
// Export Router
// ==========================================

export default router;
