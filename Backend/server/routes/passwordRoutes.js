import express from "express";

import {

    forgotPassword,

    verifyResetToken,

    resetPassword

} from "../controllers/passwordController.js";

const router = express.Router();

// ==========================================
// Forgot Password
// POST /api/password/forgot
// ==========================================

router.post(

    "/forgot",

    forgotPassword

);

// ==========================================
// Verify Reset Token
// GET /api/password/verify/:token
// ==========================================

router.get(

    "/verify/:token",

    verifyResetToken

);

// ==========================================
// Reset Password
// POST /api/password/reset/:token
// ==========================================

router.post(

    "/reset/:token",

    resetPassword

);

export default router;