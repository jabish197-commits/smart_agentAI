import Product from "../models/Product.js";
import PricePrediction from "../models/PricePrediction.js";

// ==========================================
// Generate AI Price Prediction
// ==========================================

export const generatePricePrediction = async (productId) => {

    const product = await Product.findById(productId);

    if (!product) {

        throw new Error("Product not found.");

    }

    const currentPrice = product.price;

    // ======================================
    // AI Prediction (Demo Logic)
    // ======================================

    const randomPercent = Math.floor(Math.random() * 15) - 7;

    const predictedPrice = Math.round(

        currentPrice +

        (currentPrice * randomPercent) / 100

    );

    let trend = "STABLE";

    let recommendation = "BUY_NOW";

    if (predictedPrice > currentPrice) {

        trend = "UP";

        recommendation = "BUY_NOW";

    }

    if (predictedPrice < currentPrice) {

        trend = "DOWN";

        recommendation = "WAIT";

    }

    const prediction = await PricePrediction.findOneAndUpdate(

        {

            product: product._id

        },

        {

            product: product._id,

            currentPrice,

            predictedPrice,

            predictedChange: predictedPrice - currentPrice,

            trend,

            recommendation,

            confidence: 85,

            predictionDays: 30,

            lowestExpectedPrice: Math.min(

                currentPrice,

                predictedPrice

            ),

            highestExpectedPrice: Math.max(

                currentPrice,

                predictedPrice

            ),

            $push: {

                priceHistory: {

                    price: currentPrice,

                    source: "Product"

                }

            }

        },

        {

            new: true,

            upsert: true

        }

    );

    return prediction.populate("product");

};

// ==========================================
// Get Prediction
// ==========================================

export const getPrediction = async (productId) => {

    const prediction = await PricePrediction.findOne({

        product: productId

    }).populate("product");

    if (!prediction) {

        throw new Error(

            "Prediction not found."

        );

    }

    return prediction;

};

// ==========================================
// Get Price History
// ==========================================

export const getPriceHistory = async (

    productId

) => {

    const prediction = await PricePrediction.findOne({

        product: productId

    });

    if (!prediction) {

        throw new Error(

            "Prediction not found."

        );

    }

    return prediction.priceHistory;

};