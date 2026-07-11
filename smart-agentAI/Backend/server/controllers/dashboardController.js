import {

    getDashboardStatistics,

    getMonthlySales,

    getRecentOrders,

    getBestSellingProducts,

    getLowStockProducts

} from "../services/dashboardService.js";

// ==========================================
// Dashboard Overview
// ==========================================

export const dashboardOverview = async (req, res) => {

    try {

        const statistics = await getDashboardStatistics();

        res.status(200).json({

            success: true,

            statistics

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Monthly Sales
// ==========================================

export const monthlySales = async (req, res) => {

    try {

        const sales = await getMonthlySales();

        res.status(200).json({

            success: true,

            sales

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
// Recent Orders
// ==========================================

export const recentOrders = async (req, res) => {

    try {

        const orders = await getRecentOrders();

        res.status(200).json({

            success: true,

            total: orders.length,

            orders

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
// Best Selling Products
// ==========================================

export const bestSellingProducts = async (req, res) => {

    try {

        const products = await getBestSellingProducts();

        res.status(200).json({

            success: true,

            total: products.length,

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
// Low Stock Products
// ==========================================

export const lowStockProducts = async (req, res) => {

    try {

        const products = await getLowStockProducts();

        res.status(200).json({

            success: true,

            total: products.length,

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