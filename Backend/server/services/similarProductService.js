import mongoose from "mongoose";
import Product from "../models/Product.js";
import { askGemini } from "./geminiService.js";

// ==========================================
// Calculate Similarity Score
// ==========================================

const calculateSimilarityScore = (

    sourceProduct,

    targetProduct

) => {

    let score = 0;

    if (sourceProduct.category === targetProduct.category) {

        score += 35;

    }

    if (sourceProduct.brand === targetProduct.brand) {

        score += 20;

    }

    const sourceTags = sourceProduct.aiTags || [];

    const targetTags = targetProduct.aiTags || [];

    const matchingTags = sourceTags.filter(tag =>

        targetTags.map(item => item.toLowerCase()).includes(

            tag.toLowerCase()

        )

    );

    score += matchingTags.length * 8;

    const priceDifference = Math.abs(

        sourceProduct.price - targetProduct.price

    );

    const priceBase = Math.max(

        sourceProduct.price,

        targetProduct.price,

        1

    );

    const priceSimilarity = 1 - (priceDifference / priceBase);

    score += Math.max(priceSimilarity * 20, 0);

    if (targetProduct.rating) {

        score += targetProduct.rating * 4;

    }

    if (targetProduct.stock > 0) {

        score += 5;

    }

    return Number(score.toFixed(2));

};

// ==========================================
// Get AI Similar Products
// ==========================================

export const getAISimilarProducts = async (

    productId,

    limit = 10

) => {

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

    const products = await Product.find({

        _id: {

            $ne: product._id

        }

    });

    const similarProducts = products

        .map(item => ({

            similarityScore: calculateSimilarityScore(

                product,

                item

            ),

            product: item

        }))

        .sort((first, second) =>

            second.similarityScore - first.similarityScore

        )

        .slice(0, Number(limit));

    const prompt = `
You are an AI similar product assistant.

Source product:
${JSON.stringify({
    name: product.name,
    brand: product.brand,
    category: product.category,
    price: product.price,
    rating: product.rating,
    aiTags: product.aiTags,
    specifications: product.specifications
}, null, 2)}

Similar products:
${JSON.stringify(similarProducts.map(item => ({
    name: item.product.name,
    brand: item.product.brand,
    category: item.product.category,
    price: item.product.price,
    rating: item.product.rating,
    aiTags: item.product.aiTags,
    similarityScore: item.similarityScore
})), null, 2)}

Write a short 2 sentence explanation of why these products are similar.
`;

    const aiSummary = await askGemini(prompt);

    return {

        sourceProduct: product,

        aiSummary,

        totalProducts: similarProducts.length,

        products: similarProducts.map(item => ({

            similarityScore: item.similarityScore,

            ...item.product.toObject()

        }))

    };

};
