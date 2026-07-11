import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Review from "../models/Review.js";
import Coupon from "../models/Coupon.js";

// ============================================
// Dashboard Summary
// ============================================

export const getDashboardStats = async () => {

    const totalUsers = await User.countDocuments();

    const totalProducts = await Product.countDocuments();

    const totalOrders = await Order.countDocuments();

    const totalReviews = await Review.countDocuments();

    const totalCoupons = await Coupon.countDocuments();

    const pendingOrders = await Order.countDocuments({
        orderStatus: "Pending"
    });

    const confirmedOrders = await Order.countDocuments({
        orderStatus: "Confirmed"
    });

    const shippedOrders = await Order.countDocuments({
        orderStatus: "Shipped"
    });

    const deliveredOrders = await Order.countDocuments({
        orderStatus: "Delivered"
    });

    const cancelledOrders = await Order.countDocuments({
        orderStatus: "Cancelled"
    });

    const lowStockProducts = await Product.countDocuments({
        stock: {
            $lt: 10
        }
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

    const totalRevenue =
        revenueResult.length > 0
            ? revenueResult[0].revenue
            : 0;

    return {

        totalUsers,

        totalProducts,

        totalOrders,

        totalRevenue,

        totalReviews,

        totalCoupons,

        pendingOrders,

        confirmedOrders,

        shippedOrders,

        deliveredOrders,

        cancelledOrders,

        lowStockProducts

    };

};

// ============================================
// Revenue Analytics
// ============================================

export const getRevenueAnalytics = async () => {

    const revenue = await Order.aggregate([

        {
            $match: {

                paymentStatus: "Paid"

            }

        },

        {

            $group: {

                _id: {

                    year: {

                        $year: "$createdAt"

                    },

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

                "_id.year": 1,

                "_id.month": 1

            }

        }

    ]);

    return revenue;

};

// ============================================
// Top Selling Products
// ============================================

export const getTopProducts = async () => {

    const topProducts = await Order.aggregate([

        {

            $unwind: "$products"

        },

        {

            $group: {

                _id: "$products.product",

                totalSold: {

                    $sum: "$products.quantity"

                }

            }

        },

        {

            $sort: {

                totalSold: -1

            }

        },

        {

            $limit: 10

        }

    ]);

    return topProducts;

};

// ============================================
// Category Analytics
// ============================================

export const getCategoryAnalytics = async () => {

    return await Product.aggregate([

        {

            $group: {

                _id: "$category",

                totalProducts: {

                    $sum: 1

                }

            }

        },

        {

            $sort: {

                totalProducts: -1

            }

        }

    ]);

};

// ============================================
// Low Stock Products
// ============================================

export const getLowStockProducts = async () => {

    return await Product.find({

        stock: {

            $lt: 10

        }

    });

};