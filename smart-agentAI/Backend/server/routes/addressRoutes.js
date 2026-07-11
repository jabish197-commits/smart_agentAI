import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    createAddress,

    getAddresses,

    getAddress,

    editAddress,

    removeAddress,

    makeDefaultAddress

} from "../controllers/addressController.js";

const router = express.Router();

// ==========================================
// Add Address
// ==========================================

router.post(

    "/",

    authMiddleware,

    createAddress

);

// ==========================================
// Get My Addresses
// ==========================================

router.get(

    "/",

    authMiddleware,

    getAddresses

);

// ==========================================
// Get Address By ID
// ==========================================

router.get(

    "/:id",

    authMiddleware,

    getAddress

);

// ==========================================
// Update Address
// ==========================================

router.put(

    "/:id",

    authMiddleware,

    editAddress

);

// ==========================================
// Delete Address
// ==========================================

router.delete(

    "/:id",

    authMiddleware,

    removeAddress

);

// ==========================================
// Set Default Address
// ==========================================

router.patch(

    "/default/:id",

    authMiddleware,

    makeDefaultAddress

);

export default router;