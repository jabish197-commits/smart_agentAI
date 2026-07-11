import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    welcomeEmail,

    otpEmail,

    resetPasswordEmail,

    orderEmail,

    promotionEmail

} from "../controllers/emailController.js";

const router = express.Router();

// ==========================================
// Welcome Email
// ==========================================

router.post(

    "/send-welcome",

    authMiddleware,

    welcomeEmail

);

// ==========================================
// OTP Email
// ==========================================

router.post(

    "/send-otp",

    otpEmail

);

// ==========================================
// Reset Password Email
// ==========================================

router.post(

    "/send-reset",

    resetPasswordEmail

);

// ==========================================
// Order Confirmation Email
// ==========================================

router.post(

    "/send-order",

    authMiddleware,

    orderEmail

);

// ==========================================
// Promotion Email
// ==========================================

router.post(

    "/send-promotion",

    authMiddleware,

    promotionEmail

);

export default router;