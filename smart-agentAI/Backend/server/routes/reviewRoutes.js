import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    addReview,

    getReviews,

    updateReview,

    deleteReview

} from "../controllers/reviewController.js";

const router = express.Router();

// Add Review
router.post(

    "/",

    authMiddleware,

    addReview

);

// Get Reviews
router.get(

    "/:productId",

    getReviews

);

// Update Review
router.put(

    "/:id",

    authMiddleware,

    updateReview

);

// Delete Review
router.delete(

    "/:id",

    authMiddleware,

    deleteReview

);

export default router;