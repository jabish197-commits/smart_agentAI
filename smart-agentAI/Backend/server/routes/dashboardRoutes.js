import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {

    dashboardOverview,

    monthlySales,

    recentOrders,

    bestSellingProducts,

    lowStockProducts

} from "../controllers/dashboardController.js";

const router = express.Router();

// ==========================================
// Dashboard Overview
// ==========================================

router.get(

    "/",

    authMiddleware,

    adminMiddleware,

    dashboardOverview

);

// ==========================================
// Monthly Sales
// ==========================================

router.get(

    "/sales",

    authMiddleware,

    adminMiddleware,

    monthlySales

);

// ==========================================
// Recent Orders
// ==========================================

router.get(

    "/orders",

    authMiddleware,

    adminMiddleware,

    recentOrders

);

// ==========================================
// Best Selling Products
// ==========================================

router.get(

    "/products",

    authMiddleware,

    adminMiddleware,

    bestSellingProducts

);

// ==========================================
// Low Stock Products
// ==========================================

router.get(

    "/inventory",

    authMiddleware,

    adminMiddleware,

    lowStockProducts

);

export default router;