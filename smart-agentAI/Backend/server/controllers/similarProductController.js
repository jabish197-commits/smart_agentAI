import {

    getAISimilarProducts

} from "../services/similarProductService.js";

// ==========================================
// AI Similar Products
// ==========================================

export const aiSimilarProducts = async (req, res) => {

    try {

        const { productId } = req.params;

        if (!productId) {

            return res.status(400).json({

                success: false,

                message: "Product id is required."

            });

        }

        const result = await getAISimilarProducts(

            productId,

            req.query.limit

        );

        return res.status(200).json({

            success: true,

            sourceProduct: result.sourceProduct,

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
