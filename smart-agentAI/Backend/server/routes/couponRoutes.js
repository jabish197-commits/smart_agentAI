import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    createCoupon,

    getCoupons,

    applyCoupon,

    deleteCoupon

} from "../controllers/couponController.js";

const router = express.Router();

// Create Coupon
router.post(
    "/",
    authMiddleware,
    createCoupon
);

// Get Coupons
router.get(
    "/",
    getCoupons
);

// Apply Coupon
router.post(
    "/apply",
    authMiddleware,
    applyCoupon
);

// Delete Coupon
router.delete(
    "/:id",
    authMiddleware,
    deleteCoupon
);

export default router;