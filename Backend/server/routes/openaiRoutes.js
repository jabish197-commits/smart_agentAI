import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    openAIText,

    openAIJson

} from "../controllers/openaiController.js";

const router = express.Router();

// ==========================================
// Ask OpenAI
// POST /api/openai/text
// ==========================================

router.post(

    "/text",

    authMiddleware,

    openAIText

);

// ==========================================
// Ask OpenAI JSON
// POST /api/openai/json
// ==========================================

router.post(

    "/json",

    authMiddleware,

    openAIJson

);

export default router;
