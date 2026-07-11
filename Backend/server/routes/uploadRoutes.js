import express from "express";

import upload from "../middleware/upload.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {

    uploadProduct,

    uploadProfile,

    uploadReview,

    uploadBanner,

    removeImage,

    updateImage

} from "../controllers/uploadController.js";

const router = express.Router();

// ==========================================
// Product Image Upload
// ==========================================

router.post(

    "/product",

    authMiddleware,

    adminMiddleware,

    upload.single("image"),

    uploadProduct

);

// ==========================================
// Profile Image Upload
// ==========================================

router.post(

    "/profile",

    authMiddleware,

    upload.single("image"),

    uploadProfile

);

// ==========================================
// Review Image Upload
// ==========================================

router.post(

    "/review",

    authMiddleware,

    upload.single("image"),

    uploadReview

);

// ==========================================
// Banner Image Upload
// ==========================================

router.post(

    "/banner",

    authMiddleware,

    adminMiddleware,

    upload.single("image"),

    uploadBanner

);

// ==========================================
// Replace Image
// ==========================================

router.put(

    "/:publicId",

    authMiddleware,

    upload.single("image"),

    updateImage

);

// ==========================================
// Delete Image
// ==========================================

router.delete(

    "/:publicId",

    authMiddleware,

    removeImage

);

export default router;