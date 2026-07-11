import VoiceHistory from "../models/VoiceHistory.js";
import Product from "../models/Product.js";

// ==========================================
// Process Voice Command
// ==========================================

export const processVoiceCommand = async (userId, transcript) => {

    let intent = "UNKNOWN";
    let aiResponse = "Sorry, I couldn't understand your request.";
    let detectedProduct = null;
    let products = [];

    const text = transcript.toLowerCase();

    // ======================================
    // SEARCH PRODUCTS
    // ======================================

    if (
        text.includes("show") ||
        text.includes("find") ||
        text.includes("search")
    ) {

        intent = "SEARCH";

        const keyword = transcript
            .replace(/show|find|search/gi, "")
            .trim();

        products = await Product.find({

            $or: [

                {
                    name: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    category: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    brand: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        }).limit(10);

        aiResponse = `Found ${products.length} matching product(s).`;

        if (products.length > 0) {

            detectedProduct = products[0]._id;

        }

    }

    // ======================================
    // ADD TO CART
    // ======================================

    else if (
        text.includes("add") &&
        text.includes("cart")
    ) {

        intent = "ADD_TO_CART";

        aiResponse = "Product added to your cart.";

    }

    // ======================================
    // BUY NOW
    // ======================================

    else if (
        text.includes("buy")
    ) {

        intent = "BUY_NOW";

        aiResponse = "Proceeding to Buy Now.";

    }

    // ======================================
    // CHECKOUT
    // ======================================

    else if (
        text.includes("checkout")
    ) {

        intent = "CHECKOUT";

        aiResponse = "Opening checkout page.";

    }

    // ======================================
    // RECOMMEND PRODUCTS
    // ======================================

    else if (
        text.includes("recommend") ||
        text.includes("suggest")
    ) {

        intent = "RECOMMEND";

        products = await Product.find()

            .sort({ rating: -1 })

            .limit(5);

        aiResponse = "Here are some recommended products.";

        if (products.length > 0) {

            detectedProduct = products[0]._id;

        }

    }

    // ======================================
    // SAVE HISTORY
    // ======================================

    const history = await VoiceHistory.create({

        user: userId,

        transcript,

        aiResponse,

        intent,

        detectedProduct,

        confidence: 95,

        status: "SUCCESS"

    });

    await history.populate("detectedProduct");

    return {

        history,

        products

    };

};

// ==========================================
// Get Voice History
// ==========================================

export const getVoiceHistory = async (userId) => {

    return await VoiceHistory.find({

        user: userId

    })

    .populate("detectedProduct")

    .sort({

        createdAt: -1

    });

};

// ==========================================
// Clear Voice History
// ==========================================

export const clearVoiceHistory = async (userId) => {

    await VoiceHistory.deleteMany({

        user: userId

    });

    return true;

};