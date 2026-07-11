import { searchProducts } from "../services/searchService.js";

// ==========================================
// Search Products
// ==========================================

export const search = async (req, res) => {

    try {

        const result = await searchProducts(req.query);

        res.status(200).json({

            success: true,

            totalProducts: result.total,

            currentPage: result.currentPage,

            totalPages: result.totalPages,

            products: result.products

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