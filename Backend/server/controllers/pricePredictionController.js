import {

    generatePricePrediction,

    getPrediction,

    getPriceHistory

} from "../services/pricePredictionService.js";

// ==========================================
// Generate AI Price Prediction
// POST /api/ai/predict-price
// ==========================================

export const predictPrice = async (req, res) => {

    try {

        const { productId } = req.body;

        if (!productId) {

            return res.status(400).json({

                success: false,

                message: "Product ID is required."

            });

        }

        const prediction = await generatePricePrediction(

            productId

        );

        return res.status(200).json({

            success: true,

            message: "Price prediction generated successfully.",

            prediction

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

// ==========================================
// Get AI Prediction
// GET /api/ai/prediction/:productId
// ==========================================

export const getProductPrediction = async (

    req,

    res

) => {

    try {

        const prediction = await getPrediction(

            req.params.productId

        );

        return res.status(200).json({

            success: true,

            prediction

        });

    }

    catch (error) {

        return res.status(404).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Product Price History
// GET /api/ai/price-history/:productId
// ==========================================

export const getProductPriceHistory = async (

    req,

    res

) => {

    try {

        const history = await getPriceHistory(

            req.params.productId

        );

        return res.status(200).json({

            success: true,

            totalRecords: history.length,

            history

        });

    }

    catch (error) {

        return res.status(404).json({

            success: false,

            message: error.message

        });

    }

};