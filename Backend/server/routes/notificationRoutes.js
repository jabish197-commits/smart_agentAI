import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    getNotifications,

    readNotification,

    readAllNotifications,

    deleteNotification

} from "../controllers/notificationController.js";

const router = express.Router();

// Get All Notifications
router.get(
    "/",
    authMiddleware,
    getNotifications
);

// Mark One Read
router.put(
    "/:id/read",
    authMiddleware,
    readNotification
);

// Mark All Read
router.put(
    "/read-all",
    authMiddleware,
    readAllNotifications
);

// Delete
router.delete(
    "/:id",
    authMiddleware,
    deleteNotification
);

export default router;