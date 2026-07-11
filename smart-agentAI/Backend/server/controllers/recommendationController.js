import {

    getTrendingProducts,

    getBestDeals,

    getSimilarProducts,

    getBudgetProducts

} from "../services/recommendationService.js";

// ==========================================
// Trending
// ==========================================
export const trendingProducts = async (req, res) => {

    try {

        const products = await getTrendingProducts();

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
// Deals
// ==========================================
export const bestDeals = async (req, res) => {

    try {

        const products = await getBestDeals();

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
// Similar Products
// ==========================================
export const similarProducts = async (req, res) => {

    try {

        const products = await getSimilarProducts(

            req.params.productId

        );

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
// Budget Recommendation
// ==========================================
export const budgetRecommendation = async (

    req,

    res

) => {

    try {

        const {

            budget,

            category,

            purpose

        } = req.body;

        const products = await getBudgetProducts(

            budget,

            category,

            purpose

        );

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