import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {

    create,
    getAll,
    getOne,
    update,
    remove,
    toggleStatus

} from "../controllers/categoryController.js";

const router = express.Router();

// ==========================================
// Public Routes
// ==========================================

// Get All Categories
router.get("/", getAll);

// Get Category By ID
router.get("/:id", getOne);

// ==========================================
// Admin Routes
// ==========================================

// Create Category
router.post(

    "/",

    authMiddleware,

    adminMiddleware,

    create

);

// Update Category
router.put(

    "/:id",

    authMiddleware,

    adminMiddleware,

    update

);

// Delete Category
router.delete(

    "/:id",

    authMiddleware,

    adminMiddleware,

    remove

);

// Enable / Disable Category
router.patch(

    "/:id/toggle",

    authMiddleware,

    adminMiddleware,

    toggleStatus

);

export default router;