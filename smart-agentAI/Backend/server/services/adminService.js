import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

export const getAdminDashboardData = async () => {
    const [
        totalUsers,
        activeUsers,
        blockedUsers,
        totalProducts,
        totalOrders,
        pendingOrders,
        paidOrders,
        revenueData,
        brandStock,
        categoryStock,
        lowStockProducts,
        users
    ] = await Promise.all([
        User.countDocuments(),
        User.countDocuments({ isBlocked: false }),
        User.countDocuments({ isBlocked: true }),
        Product.countDocuments(),
        Order.countDocuments(),
        Order.countDocuments({ orderStatus: "Pending" }),
        Order.countDocuments({ paymentStatus: "Paid" }),
        Order.aggregate([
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
        ]),
        Product.aggregate([
            {
                $group: {
                    _id: "$brand",
                    totalStock: {
                        $sum: "$stock"
                    },
                    totalProducts: {
                        $sum: 1
                    },
                    averagePrice: {
                        $avg: "$price"
                    }
                }
            },
            {
                $sort: {
                    totalStock: -1
                }
            }
        ]),
        Product.aggregate([
            {
                $group: {
                    _id: "$category",
                    totalStock: {
                        $sum: "$stock"
                    },
                    totalProducts: {
                        $sum: 1
                    }
                }
            },
            {
                $sort: {
                    totalStock: -1
                }
            }
        ]),
        Product.find({ stock: { $lte: 10 } })
            .sort({ stock: 1 })
            .limit(10)
            .select("name brand category stock price images"),
        User.find()
            .sort({ createdAt: -1 })
            .limit(30)
            .select("fullName email role isBlocked emailVerified lastLogin createdAt")
    ]);

    const totalRevenue = revenueData.length > 0
        ? revenueData[0].totalRevenue
        : 0;

    const totalStock = brandStock.reduce((sum, item) => (
        sum + item.totalStock
    ), 0);

    return {
        stats: {
            totalUsers,
            activeUsers,
            blockedUsers,
            totalProducts,
            totalOrders,
            pendingOrders,
            paidOrders,
            totalRevenue,
            totalStock,
            lowStockProducts: lowStockProducts.length
        },
        users,
        stock: {
            brandStock: brandStock.map((item) => ({
                brand: item._id || "Unknown",
                totalStock: item.totalStock,
                totalProducts: item.totalProducts,
                averagePrice: Math.round(item.averagePrice || 0)
            })),
            categoryStock: categoryStock.map((item) => ({
                category: item._id || "Unknown",
                totalStock: item.totalStock,
                totalProducts: item.totalProducts
            })),
            lowStockProducts
        }
    };
};

export const updateUserStatus = async (userId, status) => {
    if (!userId) {
        throw new Error("User id is required.");
    }

    if (!["active", "blocked"].includes(status)) {
        throw new Error("Valid status is required.");
    }

    const user = await User.findByIdAndUpdate(
        userId,
        {
            isBlocked: status === "blocked"
        },
        {
            new: true,
            runValidators: true
        }
    ).select("fullName email role isBlocked emailVerified lastLogin createdAt");

    if (!user) {
        throw new Error("User not found.");
    }

    return user;
};
