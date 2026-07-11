import express from "express";

import User from "../models/User.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// ==========================================
// Dashboard Statistics
// GET /api/admin/dashboard/stats
// ==========================================

router.get("/stats", authMiddleware, adminMiddleware, async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalProducts = await Product.countDocuments();

        const totalOrders = await Order.countDocuments();

        const pendingOrders = await Order.countDocuments({
            orderStatus: "Pending"
        });

        const deliveredOrders = await Order.countDocuments({
            orderStatus: "Delivered"
        });

        const cancelledOrders = await Order.countDocuments({
            orderStatus: "Cancelled"
        });

        const revenueData = await Order.aggregate([
            {
                $match: {
                    paymentStatus: "Paid"
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$totalAmount"
                    }
                }
            }
        ]);

        const totalRevenue = revenueData.length > 0
            ? revenueData[0].totalRevenue
            : 0;

        return res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalProducts,
                totalOrders,
                totalRevenue,
                pendingOrders,
                deliveredOrders,
                cancelledOrders
            }
        });

    } catch (error) {

        console.log("DASHBOARD STATS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics."
        });

    }

});

export default router;