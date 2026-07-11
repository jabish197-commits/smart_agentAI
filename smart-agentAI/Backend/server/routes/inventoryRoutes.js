import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    getInventory,

    lowStock,

    updateStock,

    inventoryHistory

} from "../controllers/inventoryController.js";

const router = express.Router();

// Get Inventory

router.get(

    "/",

    authMiddleware,

    getInventory

);

// Low Stock

router.get(

    "/low-stock",

    authMiddleware,

    lowStock

);

// Update Stock

router.put(

    "/:id",

    authMiddleware,

    updateStock

);

// Inventory Logs

router.get(

    "/history",

    authMiddleware,

    inventoryHistory

);

export default router;