import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {

    create,
    getByOrder,
    getByTrackingNumber,
    updateStatus,
    history,
    cancel

} from "../controllers/trackingController.js";

const router = express.Router();

// ==========================================
// Admin
// ==========================================

// Create Tracking
router.post(

    "/create/:orderId",

    authMiddleware,

    adminMiddleware,

    create

);

// Update Tracking Status
router.patch(

    "/:trackingId",

    authMiddleware,

    adminMiddleware,

    updateStatus

);

// Cancel Tracking
router.patch(

    "/cancel/:trackingId",

    authMiddleware,

    adminMiddleware,

    cancel

);

// ==========================================
// User
// ==========================================

// Get Tracking By Order
router.get(

    "/order/:orderId",

    authMiddleware,

    getByOrder

);

// Get Tracking By Tracking Number
router.get(

    "/:trackingNumber",

    authMiddleware,

    getByTrackingNumber

);

// Tracking History
router.get(

    "/history/:trackingId",

    authMiddleware,

    history

);

export default router;