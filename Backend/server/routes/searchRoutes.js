import express from "express";

import { search } from "../controllers/searchController.js";

const router = express.Router();

// ==========================================
// Search Products
// ==========================================

router.get("/", search);

export default router;