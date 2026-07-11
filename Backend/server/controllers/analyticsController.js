import {

    getDashboardStats,

    getRevenueAnalytics,

    getTopProducts,

    getCategoryAnalytics,

    getLowStockProducts

} from "../services/analyticsService.js";

// ==========================================
// Dashboard
// ==========================================

export const dashboard = async (req, res) => {

    try {

        const data = await getDashboardStats();

        res.status(200).json({

            success: true,

            dashboard: data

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
// Revenue Analytics
// ==========================================

export const revenueAnalytics = async (

    req,

    res

) => {

    try {

        const revenue = await getRevenueAnalytics();

        res.status(200).json({

            success: true,

            totalMonths: revenue.length,

            revenue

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
// Top Products
// ==========================================

export const topProducts = async (

    req,

    res

) => {

    try {

        const products = await getTopProducts();

        res.status(200).json({

            success: true,

            totalProducts: products.length,

            products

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
// Category Analytics
// ==========================================

export const categoryAnalytics = async (

    req,

    res

) => {

    try {

        const categories = await getCategoryAnalytics();

        res.status(200).json({

            success: true,

            totalCategories: categories.length,

            categories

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
// Low Stock Products
// ==========================================

export const lowStockProducts = async (

    req,

    res

) => {

    try {

        const products = await getLowStockProducts();

        res.status(200).json({

            success: true,

            totalProducts: products.length,

            products

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};