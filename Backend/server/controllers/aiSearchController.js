import {

    aiSearchProducts

} from "../services/aiSearchService.js";

// ==========================================
// AI Search Products
// ==========================================

export const aiSearch = async (req, res) => {

    try {

        const query = req.query.query || req.query.keyword;

        if (!query) {

            return res.status(400).json({

                success: false,

                message: "Search query is required."

            });

        }

        const result = await aiSearchProducts(query);

        return res.status(200).json({

            success: true,

            intent: result.intent,

            aiSummary: result.aiSummary,

            totalProducts: result.totalProducts,

            products: result.products

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
