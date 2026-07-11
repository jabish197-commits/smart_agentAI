import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    addToCart,
    getCart,
    updateCart,
    removeCartItem,
    clearCart
} from "../controllers/cartController.js";

const router = express.Router();

// ==========================================
// Add Product To Cart
// POST /api/cart
// ==========================================
router.post("/", authMiddleware, addToCart);

// ==========================================
// Get User Cart
// GET /api/cart
// ==========================================
router.get("/", authMiddleware, getCart);

// ==========================================
// Update Quantity
// PUT /api/cart/:id
// ==========================================
router.put("/:id", authMiddleware, updateCart);

// ==========================================
// Remove Item
// DELETE /api/cart/:id
// ==========================================
router.delete("/:id", authMiddleware, removeCartItem);

// ==========================================
// Clear Cart
// DELETE /api/cart
// ==========================================
router.delete("/", authMiddleware, clearCart);

export default router;