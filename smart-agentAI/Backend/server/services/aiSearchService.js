import Product from "../models/Product.js";
import { askGemini } from "./geminiService.js";

// ==========================================
// Parse AI Search Query
// ==========================================

const parseSearchQuery = async (query) => {

    const prompt = `
You are an AI search engine for a shopping app.

User search:
${query}

Extract shopping intent.

Return only valid JSON with this exact shape:
{
  "keyword": "main product keyword",
  "category": "category or empty string",
  "brand": "brand or empty string",
  "minPrice": 0,
  "maxPrice": 0,
  "minRating": 0,
  "inStockOnly": false,
  "sortBy": "relevance | priceLow | priceHigh | rating"
}
`;

    const aiResponse = await askGemini(prompt);

    try {

        return JSON.parse(

            aiResponse

                .replace(/```json/g, "")

                .replace(/```/g, "")

                .trim()

        );

    }

    catch (error) {

        return {

            keyword: query,

            category: "",

            brand: "",

            minPrice: 0,

            maxPrice: 0,

            minRating: 0,

            inStockOnly: false,

            sortBy: "relevance"

        };

    }

};

// ==========================================
// Normalize Search Intent
// ==========================================

const ignoredSearchWords = [
    "a",
    "an",
    "and",
    "best",
    "buy",
    "for",
    "give",
    "i",
    "in",
    "me",
    "of",
    "product",
    "products",
    "search",
    "show",
    "the",
    "to",
    "want"
];

const normalizeText = (value = "") => (
    String(value)
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
);

const getSearchTokens = (value = "") => (
    normalizeText(value)
        .split(" ")
        .filter(token => token && !ignoredSearchWords.includes(token))
);

const findMentionedValue = (query, values = []) => {
    const normalizedQuery = normalizeText(query);

    return values.find((value) => {
        const normalizedValue = normalizeText(value);

        return (
            normalizedValue &&
            normalizedQuery.split(" ").includes(normalizedValue)
        );
    });
};

const normalizeIntent = async (query, intent = {}) => {
    const brands = await Product.distinct("brand");
    const categories = await Product.distinct("category");
    const mentionedBrand = findMentionedValue(query, brands);
    const mentionedCategory = findMentionedValue(query, categories);
    const tokens = getSearchTokens(query);

    return {
        ...intent,
        keyword: tokens.join(" ") || intent.keyword || query,
        brand: mentionedBrand || intent.brand || "",
        category: mentionedCategory || intent.category || ""
    };
};

// ==========================================
// Calculate Relevance Score
// ==========================================

const calculateRelevanceScore = (

    product,

    query,

    intent

) => {

    let score = 0;

    const keyword = normalizeText(query);

    const tokens = getSearchTokens(query);

    const name = product.name?.toLowerCase() || "";

    const brand = product.brand?.toLowerCase() || "";

    const category = product.category?.toLowerCase() || "";

    const description = product.description?.toLowerCase() || "";

    const requestedBrand = normalizeText(intent.brand);

    const requestedCategory = normalizeText(intent.category);

    if (requestedBrand && brand !== requestedBrand) {

        return -1000;

    }

    if (name.includes(keyword)) {

        score += 40;

    }

    if (brand.includes(keyword)) {

        score += 25;

    }

    if (category.includes(keyword)) {

        score += 20;

    }

    if (description.includes(keyword)) {

        score += 10;

    }

    tokens.forEach((token) => {

        if (brand === token) {

            score += 90;

        }

        if (name.includes(token)) {

            score += 35;

        }

        if (category.includes(token)) {

            score += 25;

        }

        if (description.includes(token)) {

            score += 8;

        }

    });

    if (

        intent.brand &&

        brand === requestedBrand

    ) {

        score += 120;

    }

    if (

        intent.category &&

        category === requestedCategory

    ) {

        score += 60;

    }

    if (product.rating) {

        score += product.rating * 5;

    }

    if (product.stock > 0) {

        score += 5;

    }

    if (product.discount) {

        score += Math.min(product.discount, 20);

    }

    return score;

};

// ==========================================
// AI Product Search
// ==========================================

export const aiSearchProducts = async (query) => {

    if (!query) {

        throw new Error("Search query is required.");

    }

    const parsedIntent = await parseSearchQuery(query);

    const intent = await normalizeIntent(query, parsedIntent);

    const filter = {};

    if (intent.category) {

        filter.category = {

            $regex: intent.category,

            $options: "i"

        };

    }

    if (intent.brand) {

        filter.brand = {

            $regex: intent.brand,

            $options: "i"

        };

    }

    if (intent.minPrice || intent.maxPrice) {

        filter.price = {};

        if (intent.minPrice) {

            filter.price.$gte = Number(intent.minPrice);

        }

        if (intent.maxPrice) {

            filter.price.$lte = Number(intent.maxPrice);

        }

    }

    if (intent.minRating) {

        filter.rating = {

            $gte: Number(intent.minRating)

        };

    }

    if (intent.inStockOnly) {

        filter.stock = {

            $gt: 0

        };

    }

    let products = await Product.find(filter);

    if (products.length === 0) {

        products = await Product.find();

    }

    const rankedProducts = products

        .map(product => ({

            product,

            relevanceScore: calculateRelevanceScore(

                product,

                intent.keyword || query,

                intent

            )

        }))

        .sort((first, second) => {

            if (intent.sortBy === "priceLow") {

                return first.product.price - second.product.price;

            }

            if (intent.sortBy === "priceHigh") {

                return second.product.price - first.product.price;

            }

            if (intent.sortBy === "rating") {

                return second.product.rating - first.product.rating;

            }

            return second.relevanceScore - first.relevanceScore;

        })

        .slice(0, 20);

    const prompt = `
You are an AI shopping search assistant.

User searched:
${query}

Detected intent:
${JSON.stringify(intent, null, 2)}

Top matching products:
${JSON.stringify(rankedProducts.map(item => ({
    name: item.product.name,
    brand: item.product.brand,
    category: item.product.category,
    price: item.product.price,
    rating: item.product.rating,
    stock: item.product.stock,
    relevanceScore: item.relevanceScore
})), null, 2)}

Write a short helpful search explanation in 2 sentences.
`;

    const aiSummary = await askGemini(prompt);

    return {

        intent,

        aiSummary,

        totalProducts: rankedProducts.length,

        products: rankedProducts.map(item => ({

            relevanceScore: item.relevanceScore,

            ...item.product.toObject()

        }))

    };

};
