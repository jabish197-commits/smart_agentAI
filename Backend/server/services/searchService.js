import Product from "../models/Product.js";

// ==========================================
// Search Products
// ==========================================

export const searchProducts = async (query) => {

    const {

        keyword,

        category,

        brand,

        minPrice,

        maxPrice,

        rating,

        inStock,

        sort,

        page = 1,

        limit = 10

    } = query;

    const filter = {};

    // ==========================================
    // Keyword Search
    // ==========================================

    if (keyword) {

        filter.$or = [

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

    // ==========================================
    // Category
    // ==========================================

    if (category) {

        filter.category = category;

    }

    // ==========================================
    // Brand
    // ==========================================

    if (brand) {

        filter.brand = brand;

    }

    // ==========================================
    // Price
    // ==========================================

    if (minPrice || maxPrice) {

        filter.price = {};

        if (minPrice)

            filter.price.$gte = Number(minPrice);

        if (maxPrice)

            filter.price.$lte = Number(maxPrice);

    }

    // ==========================================
    // Rating
    // ==========================================

    if (rating) {

        filter.rating = {

            $gte: Number(rating)

        };

    }

    // ==========================================
    // Stock
    // ==========================================

    if (inStock === "true") {

        filter.stock = {

            $gt: 0

        };

    }

    // ==========================================
    // Sorting
    // ==========================================

    let sortOption = {

        createdAt: -1

    };

    switch (sort) {

        case "priceLow":

            sortOption = {

                price: 1

            };

            break;

        case "priceHigh":

            sortOption = {

                price: -1

            };

            break;

        case "rating":

            sortOption = {

                rating: -1

            };

            break;

        case "newest":

            sortOption = {

                createdAt: -1

            };

            break;

        default:

            break;

    }

    // ==========================================
    // Pagination
    // ==========================================

    const skip = (page - 1) * limit;

    const products = await Product.find(filter)

        .sort(sortOption)

        .skip(skip)

        .limit(Number(limit));

    const total = await Product.countDocuments(filter);

    return {

        total,

        currentPage: Number(page),

        totalPages: Math.ceil(total / limit),

        products

    };

};