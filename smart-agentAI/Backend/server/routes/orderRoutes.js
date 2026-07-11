import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {

    createOrder,

    getMyOrders,

    getOrderById,

    updateOrderStatus,

    cancelOrder

} from "../controllers/orderController.js";

const router = express.Router();

// ==========================================
// User Routes
// ==========================================

// Create Order
router.post(

    "/",

    authMiddleware,

    createOrder

);

// Get Logged-in User Orders
router.get(

    "/my-orders",

    authMiddleware,

    getMyOrders

);

// Get Single Order
router.get(

    "/:id",

    authMiddleware,

    getOrderById

);

// Cancel Order
router.patch(

    "/:id/cancel",

    authMiddleware,

    cancelOrder

);

// ==========================================
// Admin Routes
// ==========================================

// Update Order Status
router.patch(

    "/:id/status",

    authMiddleware,

    adminMiddleware,

    updateOrderStatus

);

export default router;