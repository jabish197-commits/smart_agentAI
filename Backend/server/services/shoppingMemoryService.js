import mongoose from "mongoose";
import Cart from "../models/Cart.js";
import Wishlist from "../models/Wishlist.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import ShoppingMemory from "../models/ShoppingMemory.js";
import { askGemini } from "./geminiService.js";

// ==========================================
// Score Preference
// ==========================================

const scorePreference = (

    map,

    name,

    score

) => {

    if (!name) {

        return;

    }

    const key = name.toString().trim();

    if (!key) {

        return;

    }

    map.set(

        key,

        (map.get(key) || 0) + score

    );

};

// ==========================================
// Format Preference
// ==========================================

const formatPreference = (map) => {

    return Array.from(map.entries())

        .map(([name, score]) => ({

            name,

            score

        }))

        .sort((first, second) => second.score - first.score)

        .slice(0, 10);

};

// ==========================================
// Get Shopping Memory
// ==========================================

export const getShoppingMemory = async (userId) => {

    if (!userId) {

        throw new Error("User id is required.");

    }

    let memory = await ShoppingMemory.findOne({

        user: userId

    }).populate("recentInteractions.product");

    if (!memory) {

        memory = await ShoppingMemory.create({

            user: userId

        });

    }

    return memory;

};

// ==========================================
// Add Shopping Interaction
// ==========================================

export const addShoppingInteraction = async (

    userId,

    productId,

    action = "viewed"

) => {

    if (!userId) {

        throw new Error("User id is required.");

    }

    if (!productId) {

        throw new Error("Product id is required.");

    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {

        throw new Error("Invalid product id.");

    }

    const product = await Product.findById(productId);

    if (!product) {

        throw new Error("Product not found.");

    }

    const allowedActions = [

        "viewed",

        "searched",

        "cart",

        "wishlist",

        "ordered"

    ];

    if (!allowedActions.includes(action)) {

        throw new Error("Invalid shopping action.");

    }

    const actionWeights = {

        viewed: 1,

        searched: 1,

        cart: 3,

        wishlist: 4,

        ordered: 6

    };

    const memory = await getShoppingMemory(userId);

    memory.recentInteractions.unshift({

        product: productId,

        action,

        weight: actionWeights[action]

    });

    memory.recentInteractions = memory.recentInteractions.slice(0, 50);

    await memory.save();

    return await refreshShoppingMemory(userId);

};

// ==========================================
// Refresh Shopping Memory
// ==========================================

export const refreshShoppingMemory = async (userId) => {

    if (!userId) {

        throw new Error("User id is required.");

    }

    const memory = await getShoppingMemory(userId);

    const categoryScores = new Map();

    const brandScores = new Map();

    const prices = [];

    await memory.populate("recentInteractions.product");

    memory.recentInteractions.forEach(interaction => {

        const product = interaction.product;

        if (!product) {

            return;

        }

        scorePreference(categoryScores, product.category, interaction.weight);

        scorePreference(brandScores, product.brand, interaction.weight);

        if (product.price) {

            prices.push(product.price);

        }

    });

    const cartItems = await Cart.find({

        user: userId

    }).populate("product");

    cartItems.forEach(item => {

        scorePreference(categoryScores, item.product?.category, 3);

        scorePreference(brandScores, item.product?.brand, 3);

        if (item.product?.price) {

            prices.push(item.product.price);

        }

    });

    const wishlistItems = await Wishlist.find({

        user: userId

    }).populate("product");

    wishlistItems.forEach(item => {

        scorePreference(categoryScores, item.product?.category, 4);

        scorePreference(brandScores, item.product?.brand, 4);

        if (item.product?.price) {

            prices.push(item.product.price);

        }

    });

    const orders = await Order.find({

        user: userId

    })

    .populate("products.product")

    .sort({

        createdAt: -1

    }).limit(20);

    orders.forEach(order => {

        order.products.forEach(item => {

            scorePreference(categoryScores, item.product?.category, 6);

            scorePreference(brandScores, item.product?.brand, 6);

            if (item.price) {

                prices.push(item.price);

            }

        });

    });

    const favoriteCategories = formatPreference(categoryScores);

    const favoriteBrands = formatPreference(brandScores);

    const preferredBudget = prices.length > 0

        ? {

            min: Math.min(...prices),

            max: Math.max(...prices)

        }

        : memory.preferredBudget;

    const prompt = `
You are an AI shopping memory assistant.

Create a short shopper profile from this data:

${JSON.stringify({
    favoriteCategories,
    favoriteBrands,
    preferredBudget
}, null, 2)}

Return only a concise 2 sentence summary for future product recommendations.
`;

    let aiSummary = memory.aiSummary;

    if (

        favoriteCategories.length > 0 ||

        favoriteBrands.length > 0

    ) {

        aiSummary = await askGemini(prompt);

    }

    memory.favoriteCategories = favoriteCategories;

    memory.favoriteBrands = favoriteBrands;

    memory.preferredBudget = preferredBudget;

    memory.aiSummary = aiSummary;

    memory.lastAnalyzedAt = new Date();

    await memory.save();

    return memory;

};
