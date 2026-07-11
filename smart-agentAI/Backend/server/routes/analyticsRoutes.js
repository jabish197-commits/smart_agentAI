import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    dashboard,

    revenueAnalytics,

    topProducts,

    categoryAnalytics,

    lowStockProducts

} from "../controllers/analyticsController.js";

const router = express.Router();

// ==========================================
// Dashboard Analytics
// ==========================================

router.get(

    "/dashboard",

    authMiddleware,

    dashboard

);

// ==========================================
// Revenue Analytics
// ==========================================

router.get(

    "/revenue",

    authMiddleware,

    revenueAnalytics

);

// ==========================================
// Top Selling Products
// ==========================================

router.get(

    "/top-products",

    authMiddleware,

    topProducts

);

// ==========================================
// Category Analytics
// ==========================================

router.get(

    "/categories",

    authMiddleware,

    categoryAnalytics

);

// ==========================================
// Low Stock Products
// ==========================================

router.get(

    "/low-stock",

    authMiddleware,

    lowStockProducts

);

export default router;