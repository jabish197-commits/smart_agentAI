import mongoose from "mongoose";
import Product from "../models/Product.js";
import { askGemini } from "./geminiService.js";

const priceRanges = {
    mobiles: [7000, 95000],
    laptops: [28000, 180000],
    tablets: [12000, 85000],
    smartwatches: [1800, 55000],
    headphones: [900, 45000],
    cameras: [22000, 240000],
    tvs: [14000, 220000],
    gaming: [1200, 85000],
    default: [1000, 100000]
};

const brandMultipliers = {
    apple: 1.45,
    samsung: 1.15,
    oneplus: 1.08,
    sony: 1.18,
    lg: 1.05,
    dell: 1.08,
    hp: 1.04,
    lenovo: 0.98,
    xiaomi: 0.82,
    vivo: 0.78,
    realme: 0.76
};

const sellerNames = [
    "Amazon",
    "Flipkart",
    "Croma",
    "Reliance Digital",
    "Tata Cliq"
];

const getProductPriceCategory = (product = {}) => {
    const category = String(product.category || "").toLowerCase();
    const name = String(product.name || "").toLowerCase();

    if (category.includes("gaming") || name.includes("gaming")) {
        return "gaming";
    }

    return Object.keys(priceRanges).find((key) => (
        category.includes(key) ||
        name.includes(key)
    )) || "default";
};

const getStableNumber = (text = "") => (
    String(text)
        .split("")
        .reduce((total, character) => total + character.charCodeAt(0), 0)
);

const getMarketBasePrice = (product = {}) => {
    const category = getProductPriceCategory(product);
    const [minPrice, maxPrice] = priceRanges[category] || priceRanges.default;
    const brand = String(product.brand || "").toLowerCase();
    const brandMultiplier = brandMultipliers[brand] || 1;
    const stableNumber = getStableNumber(`${product.brand}-${product.name}-${product.category}`);
    const rangePosition = (stableNumber % 70) / 100;
    const basePrice = minPrice + ((maxPrice - minPrice) * rangePosition);

    return Math.max(
        minPrice,
        Math.round((basePrice * brandMultiplier) / 100) * 100
    );
};

const parseMarketPrice = (priceText = "") => {
    const price = Number(String(priceText).replace(/[^0-9.]/g, ""));

    return Number.isFinite(price) && price > 0 ? Math.round(price) : null;
};

const buildFallbackMarketOffers = (product = {}) => {
    const basePrice = getMarketBasePrice(product);

    return sellerNames.map((seller, index) => {
        const priceOffset = 1 + ((index - 2) * 0.035);
        const price = Math.max(1, Math.round((basePrice * priceOffset) / 100) * 100);

        return {
            platform: seller,
            url: "",
            price,
            source: "Market Estimate"
        };
    });
};

const fetchGoogleShoppingOffers = async (product = {}) => {
    if (!process.env.SERPAPI_KEY) {
        return [];
    }

    const searchParams = new URLSearchParams({
        engine: "google_shopping",
        q: `${product.brand} ${product.name} ${product.category} India price`,
        gl: "in",
        hl: "en",
        api_key: process.env.SERPAPI_KEY
    });

    const response = await fetch(`https://serpapi.com/search.json?${searchParams.toString()}`);

    if (!response.ok) {
        return [];
    }

    const data = await response.json();
    const results = Array.isArray(data.shopping_results) ? data.shopping_results : [];

    return results
        .map((item) => ({
            platform: item.source || "Google Shopping",
            url: item.link || item.product_link || "",
            price: parseMarketPrice(item.extracted_price || item.price),
            source: "Google Shopping"
        }))
        .filter((offer) => offer.price);
};

const getMarketOffers = async (product = {}) => {
    try {
        const googleOffers = await fetchGoogleShoppingOffers(product);

        if (googleOffers.length > 0) {
            return googleOffers;
        }

        return buildFallbackMarketOffers(product);
    }
    catch {
        return buildFallbackMarketOffers(product);
    }
};

// ==========================================
// Build Price Offers
// ==========================================

const buildPriceOffers = (product) => {

    const offers = [];

    if (product.price) {

        offers.push({

            platform: product.seller || "SmartBuy",

            url: "",

            price: product.price,

            source: "Product"

        });

    }

    product.platforms?.forEach(platform => {

        if (platform.price) {

            offers.push({

                platform: platform.name,

                url: platform.url,

                price: platform.price,

                source: "Platform"

            });

        }

    });

    return offers.sort((first, second) => first.price - second.price);

};

// ==========================================
// Get Cheapest Price
// ==========================================

export const getCheapestPrice = async (productId) => {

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

    const offers = buildPriceOffers(product);

    if (offers.length === 0) {

        throw new Error("No price offers found for this product.");

    }

    const cheapestOffer = offers[0];

    const highestOffer = offers[offers.length - 1];

    const savings = highestOffer.price - cheapestOffer.price;

    const savingsPercent = highestOffer.price > 0

        ? Number(((savings / highestOffer.price) * 100).toFixed(2))

        : 0;

    const prompt = `
You are an AI cheapest price assistant.

Product:
${JSON.stringify({
    name: product.name,
    brand: product.brand,
    category: product.category,
    rating: product.rating,
    totalReviews: product.totalReviews
}, null, 2)}

Available offers:
${JSON.stringify(offers, null, 2)}

Cheapest offer:
${JSON.stringify(cheapestOffer, null, 2)}

Write a short buying recommendation in 2 sentences.
`;

    const aiSummary = await askGemini(prompt);

    return {

        product,

        cheapestOffer,

        highestOffer,

        totalOffers: offers.length,

        savings,

        savingsPercent,

        offers,

        aiSummary

    };

};

// ==========================================
// Find Cheapest Products
// ==========================================

export const findCheapestProducts = async (filters = {}) => {

    const {

        category,

        brand,

        keyword,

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

    if (keyword) {

        query.$or = [

            {

                name: {

                    $regex: keyword,

                    $options: "i"

                }

            },

            {

                description: {

                    $regex: keyword,

                    $options: "i"

                }

            }

        ];

    }

    const products = await Product.find(query);

    const cheapestProducts = products

        .map(product => {

            const offers = buildPriceOffers(product);

            return {

                product,

                cheapestOffer: offers[0] || null,

                totalOffers: offers.length

            };

        })

        .filter(item => item.cheapestOffer)

        .sort((first, second) =>

            first.cheapestOffer.price - second.cheapestOffer.price

        )

        .slice(0, Number(limit));

    return {

        totalProducts: cheapestProducts.length,

        products: cheapestProducts.map(item => ({

            cheapestOffer: item.cheapestOffer,

            totalOffers: item.totalOffers,

            ...item.product.toObject()

        }))

    };

};

// ==========================================
// Sync Market Prices
// ==========================================

export const syncMarketPrices = async (options = {}) => {
    const {
        limit = 200
    } = options;

    const products = await Product.find()
        .sort({ createdAt: -1 })
        .limit(Number(limit));

    const updatedProducts = [];

    for (const product of products) {
        const offers = await getMarketOffers(product);
        const sortedOffers = offers.sort((first, second) => first.price - second.price);
        const cheapestOffer = sortedOffers[0];

        if (!cheapestOffer) {
            continue;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            product._id,
            {
                price: cheapestOffer.price,
                platforms: sortedOffers.map((offer) => ({
                    name: offer.platform,
                    url: offer.url,
                    price: offer.price
                }))
            },
            {
                new: true,
                runValidators: true
            }
        );

        updatedProducts.push(updatedProduct);
    }

    return {
        totalProducts: products.length,
        updatedProducts: updatedProducts.length,
        priceSource: process.env.SERPAPI_KEY ? "Google Shopping" : "Market Estimate",
        products: updatedProducts
    };
};
