import {

    analyzeProductReviews

} from "../services/reviewAnalysisService.js";

// ==========================================
// Analyze Product Reviews
// ==========================================

export const analyzeReviews = async (

    req,

    res

) => {

    try {

        const { productId } = req.params;

        if (!productId) {

            return res.status(400).json({

                success: false,

                message: "Product id is required."

            });

        }

        const analysis = await analyzeProductReviews(

            productId

        );

        return res.status(200).json({

            success: true,

            message: "Review analysis generated successfully.",

            analysis

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
