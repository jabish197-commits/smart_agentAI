import Product from "../models/Product.js";
import PricePrediction from "../models/PricePrediction.js";

// ==========================================
// Save Current Product Price
// ==========================================

export const saveCurrentPrice = async (productId) => {

    const product = await Product.findById(productId);

    if (!product) {

        throw new Error("Product not found.");

    }

    let prediction = await PricePrediction.findOne({

        product: productId

    });

    if (!prediction) {

        prediction = await PricePrediction.create({

            product: productId,

            currentPrice: product.price,

            predictedPrice: product.price,

            lowestExpectedPrice: product.price,

            highestExpectedPrice: product.price,

            recommendation: "BUY_NOW",

            trend: "STABLE",

            confidence: 100,

            priceHistory: []

        });

    }

    prediction.priceHistory.push({

        price: product.price,

        source: "System"

    });

    prediction.currentPrice = product.price;

    await prediction.save();

    return prediction;

};

// ==========================================
// Get Complete History
// ==========================================

export const getCompleteHistory = async (

    productId

) => {

    const history = await PricePrediction.findOne({

        product: productId

    });

    if (!history) {

        throw new Error(

            "No price history found."

        );

    }

    return history.priceHistory;

};