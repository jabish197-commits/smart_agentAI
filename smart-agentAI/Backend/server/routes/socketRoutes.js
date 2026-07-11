import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    testNotification,

    testOrderStatus,

    testInventory,

    testDashboard,

    testPromotion,

    testNewProduct,

    testPriceUpdate,

    testCoupon,

    testReview,

    testRecommendation

} from "../controllers/socketController.js";

const router = express.Router();

// ==========================================
// Notification
// ==========================================

router.post(

    "/notification",

    authMiddleware,

    testNotification

);

// ==========================================
// Order Status
// ==========================================

router.post(

    "/order-status",

    authMiddleware,

    testOrderStatus

);

// ==========================================
// Inventory
// ==========================================

router.post(

    "/inventory",

    authMiddleware,

    testInventory

);

// ==========================================
// Dashboard
// ==========================================

router.post(

    "/dashboard",

    authMiddleware,

    testDashboard

);

// ==========================================
// Promotion
// ==========================================

router.post(

    "/promotion",

    authMiddleware,

    testPromotion

);

// ==========================================
// New Product
// ==========================================

router.post(

    "/new-product",

    authMiddleware,

    testNewProduct

);

// ==========================================
// Price Update
// ==========================================

router.post(

    "/price-update",

    authMiddleware,

    testPriceUpdate

);

// ==========================================
// Coupon
// ==========================================

router.post(

    "/coupon",

    authMiddleware,

    testCoupon

);

// ==========================================
// Review
// ==========================================

router.post(

    "/review",

    authMiddleware,

    testReview

);

// ==========================================
// Recommendation
// ==========================================

router.post(

    "/recommendation",

    authMiddleware,

    testRecommendation

);

export default router;