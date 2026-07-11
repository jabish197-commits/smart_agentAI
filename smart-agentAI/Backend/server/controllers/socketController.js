import {

    sendNotification,

    sendOrderStatus,

    sendInventoryUpdate,

    sendDashboardUpdate,

    sendNewProduct,

    sendPriceUpdate,

    sendCoupon,

    sendReview,

    sendRecommendation,

    sendPromotion

} from "../services/socketService.js";

// ==========================================
// Test Notification
// ==========================================

export const testNotification = async (req, res) => {

    try {

        const { userId, title, message } = req.body;

        sendNotification(userId, {

            title,

            message,

            createdAt: new Date()

        });

        res.status(200).json({

            success: true,

            message: "Notification emitted successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Test Order Status
// ==========================================

export const testOrderStatus = async (req, res) => {

    try {

        const { userId, order } = req.body;

        sendOrderStatus(userId, order);

        res.status(200).json({

            success: true,

            message: "Order status emitted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Inventory Update
// ==========================================

export const testInventory = async (req, res) => {

    try {

        sendInventoryUpdate(req.body);

        res.status(200).json({

            success: true,

            message: "Inventory update emitted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Dashboard Update
// ==========================================

export const testDashboard = async (req, res) => {

    try {

        sendDashboardUpdate(req.body);

        res.status(200).json({

            success: true,

            message: "Dashboard update emitted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Promotion
// ==========================================

export const testPromotion = async (req, res) => {

    try {

        sendPromotion(req.body);

        res.status(200).json({

            success: true,

            message: "Promotion emitted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// New Product
// ==========================================

export const testNewProduct = async (req, res) => {

    try {

        sendNewProduct(req.body);

        res.status(200).json({

            success: true,

            message: "New product event emitted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Price Update
// ==========================================

export const testPriceUpdate = async (req, res) => {

    try {

        sendPriceUpdate(req.body);

        res.status(200).json({

            success: true,

            message: "Price update emitted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Coupon
// ==========================================

export const testCoupon = async (req, res) => {

    try {

        sendCoupon(req.body);

        res.status(200).json({

            success: true,

            message: "Coupon event emitted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Review
// ==========================================

export const testReview = async (req, res) => {

    try {

        sendReview(req.body);

        res.status(200).json({

            success: true,

            message: "Review event emitted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// AI Recommendation
// ==========================================

export const testRecommendation = async (req, res) => {

    try {

        const { userId, recommendations } = req.body;

        sendRecommendation(userId, recommendations);

        res.status(200).json({

            success: true,

            message: "Recommendation emitted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};