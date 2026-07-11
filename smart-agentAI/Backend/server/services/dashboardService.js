import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

// ==========================================
// Dashboard Statistics
// ==========================================

export const getDashboardStatistics = async () => {

    const totalUsers = await User.countDocuments();

    const totalProducts = await Product.countDocuments();

    const totalOrders = await Order.countDocuments();

    const deliveredOrders = await Order.countDocuments({

        orderStatus: "Delivered"

    });

    const pendingOrders = await Order.countDocuments({

        orderStatus: "Pending"

    });

    const cancelledOrders = await Order.countDocuments({

        orderStatus: "Cancelled"

    });

    const lowStockProducts = await Product.countDocuments({

        stock: {

            $lte: 10,

            $gt: 0

        }

    });

    const outOfStockProducts = await Product.countDocuments({

        stock: 0

    });

    const revenueResult = await Order.aggregate([

        {

            $match: {

                paymentStatus: "Paid"

            }

        },

        {

            $group: {

                _id: null,

                revenue: {

                    $sum: "$totalAmount"

                }

            }

        }

    ]);

    const totalRevenue = revenueResult.length
        ? revenueResult[0].revenue
        : 0;

    return {

        totalUsers,

        totalProducts,

        totalOrders,

        totalRevenue,

        pendingOrders,

        deliveredOrders,

        cancelledOrders,

        lowStockProducts,

        outOfStockProducts

    };

};

// ==========================================
// Monthly Sales
// ==========================================

export const getMonthlySales = async () => {

    return await Order.aggregate([

        {

            $match: {

                paymentStatus: "Paid"

            }

        },

        {

            $group: {

                _id: {

                    month: {

                        $month: "$createdAt"

                    }

                },

                revenue: {

                    $sum: "$totalAmount"

                },

                orders: {

                    $sum: 1

                }

            }

        },

        {

            $sort: {

                "_id.month": 1

            }

        }

    ]);

};

// ==========================================
// Recent Orders
// ==========================================

export const getRecentOrders = async () => {

    return await Order.find()

        .populate("user", "fullName email")

        .sort({

            createdAt: -1

        })

        .limit(10);

};

// ==========================================
// Best Selling Products
// ==========================================

export const getBestSellingProducts = async () => {

    return await Product.find()

        .sort({

            totalReviews: -1,

            rating: -1

        })

        .limit(10);

};

// ==========================================
// Low Stock Products
// ==========================================

export const getLowStockProducts = async () => {

    return await Product.find({

        stock: {

            $lte: 10

        }

    }).sort({

        stock: 1

    });

};