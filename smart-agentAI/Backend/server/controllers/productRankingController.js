import {

    rankProducts

} from "../services/productRankingService.js";

// ==========================================
// Rank Products
// ==========================================

export const rankedProducts = async (req, res) => {

    try {

        const result = await rankProducts(

            req.user?.id,

            req.query

        );

        return res.status(200).json({

            success: true,

            aiSummary: result.aiSummary,

            totalProducts: result.totalProducts,

            products: result.products

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
