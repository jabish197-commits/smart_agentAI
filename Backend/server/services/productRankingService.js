import Product from "../models/Product.js";
import ShoppingMemory from "../models/ShoppingMemory.js";
import { askGemini } from "./geminiService.js";

// ==========================================
// Calculate Product Rank Score
// ==========================================

const calculateProductRankScore = (

    product,

    userMemory,

    purpose

) => {

    let score = 0;

    const ratingScore = (product.rating || 0) * 12;

    const reviewScore = Math.min(product.totalReviews || 0, 100) * 0.2;

    const discountScore = Math.min(product.discount || 0, 50) * 0.5;

    const stockScore = product.stock > 0

        ? 10

        : -30;

    const featuredScore = product.isFeatured

        ? 8

        : 0;

    score += ratingScore;

    score += reviewScore;

    score += discountScore;

    score += stockScore;

    score += featuredScore;

    if (

        product.originalPrice > 0 &&

        product.price > 0 &&

        product.price < product.originalPrice

    ) {

        score += Math.min(

            ((product.originalPrice - product.price) / product.originalPrice) * 20,

            20

        );

    }

    if (purpose) {

        const normalizedPurpose = purpose.toLowerCase();

        const productText = [

            product.name,

            product.brand,

            product.category,

            product.description,

            ...(product.aiTags || [])

        ].join(" ").toLowerCase();

        if (productText.includes(normalizedPurpose)) {

            score += 25;

        }

    }

    if (userMemory) {

        const categoryPreference = userMemory.favoriteCategories?.find(item =>

            item.name.toLowerCase() === product.category.toLowerCase()

        );

        const brandPreference = userMemory.favoriteBrands?.find(item =>

            item.name.toLowerCase() === product.brand.toLowerCase()

        );

        if (categoryPreference) {

            score += categoryPreference.score * 2;

        }

        if (brandPreference) {

            score += brandPreference.score * 2;

        }

        if (

            userMemory.preferredBudget?.max > 0 &&

            product.price >= userMemory.preferredBudget.min &&

            product.price <= userMemory.preferredBudget.max

        ) {

            score += 15;

        }

    }

    return Number(score.toFixed(2));

};

// ==========================================
// Rank Products
// ==========================================

export const rankProducts = async (

    userId,

    filters = {}

) => {

    const {

        category,

        brand,

        minPrice,

        maxPrice,

        purpose,

        limit = 20

    } = filters;

    const query = {};

    if (category) {

        query.category = {

            $regex: category,

            $options: "i"

        };

    }

    if (brand) {

        query.brand = {

            $regex: brand,

            $options: "i"

        };

    }

    if (minPrice || maxPrice) {

        query.price = {};

        if (minPrice) {

            query.price.$gte = Number(minPrice);

        }

        if (maxPrice) {

            query.price.$lte = Number(maxPrice);

        }

    }

    const products = await Product.find(query);

    const userMemory = userId

        ? await ShoppingMemory.findOne({

            user: userId

        })

        : null;

    const rankedProducts = products

        .map(product => ({

            rankScore: calculateProductRankScore(

                product,

                userMemory,

                purpose

            ),

            product

        }))

        .sort((first, second) => second.rankScore - first.rankScore)

        .slice(0, Number(limit));

    const prompt = `
You are an AI product ranking assistant.

Ranking filters:
${JSON.stringify(filters, null, 2)}

Top ranked products:
${JSON.stringify(rankedProducts.map(item => ({
    name: item.product.name,
    brand: item.product.brand,
    category: item.product.category,
    price: item.product.price,
    rating: item.product.rating,
    totalReviews: item.product.totalReviews,
    stock: item.product.stock,
    discount: item.product.discount,
    rankScore: item.rankScore
})), null, 2)}

Write a short 2 sentence explanation for why these products rank highest.
`;

    const aiSummary = await askGemini(prompt);

    return {

        aiSummary,

        totalProducts: rankedProducts.length,

        products: rankedProducts.map((item, index) => ({

            rank: index + 1,

            rankScore: item.rankScore,

            ...item.product.toObject()

        }))

    };

};
