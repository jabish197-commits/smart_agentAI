import mongoose from "mongoose";
import Product from "../models/Product.js";
import Review from "../models/Review.js";
import { askGemini } from "./geminiService.js";

// ==========================================
// Analyze Product Reviews
// ==========================================
export const analyzeProductReviews = async (productId) => {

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

    const reviews = await Review.find({

        product: productId

    })

    .select("rating comment createdAt")

    .sort({

        createdAt: -1

    })

    .limit(100);

    if (reviews.length === 0) {

        return {

            product,

            totalReviews: 0,

            averageRating: product.rating || 0,

            aiSummary: "No reviews available for analysis.",

            positivePoints: [],

            negativePoints: [],

            buyingAdvice: "Review analysis will be available after customers add reviews."

        };

    }

    const reviewData = reviews.map(review => ({

        rating: review.rating,

        comment: review.comment

    }));

    const prompt = `
You are an AI review analyst for a shopping application.

Product:
${JSON.stringify({
    name: product.name,
    brand: product.brand,
    category: product.category,
    price: product.price,
    rating: product.rating,
    totalReviews: product.totalReviews
}, null, 2)}

Reviews:
${JSON.stringify(reviewData, null, 2)}

Return only valid JSON with this exact shape:
{
  "aiSummary": "short customer sentiment summary",
  "sentiment": "positive | neutral | negative",
  "positivePoints": ["point"],
  "negativePoints": ["point"],
  "commonIssues": ["issue"],
  "bestFor": ["buyer type"],
  "buyingAdvice": "clear recommendation"
}
`;

    const aiResponse = await askGemini(prompt);

    let analysis;

    try {

        analysis = JSON.parse(

            aiResponse

                .replace(/```json/g, "")

                .replace(/```/g, "")

                .trim()

        );

    }

    catch (error) {

        analysis = {

            aiSummary: aiResponse,

            sentiment: "neutral",

            positivePoints: [],

            negativePoints: [],

            commonIssues: [],

            bestFor: [],

            buyingAdvice: "Review analysis completed, but structured AI output was unavailable."

        };

    }

    return {

        product,

        totalReviews: reviews.length,

        averageRating: product.rating || 0,

        ...analysis

    };

};
