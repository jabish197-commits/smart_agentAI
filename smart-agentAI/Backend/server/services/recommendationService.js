import Product from "../models/Product.js";

// ==========================================
// Trending Products
// ==========================================
export const getTrendingProducts = async () => {

    return await Product.find()

        .sort({

            rating: -1,

            totalReviews: -1

        })

        .limit(10);

};

// ==========================================
// Best Deals
// ==========================================
export const getBestDeals = async () => {

    return await Product.find()

        .sort({

            discount: -1

        })

        .limit(10);

};

// ==========================================
// Similar Products
// ==========================================
export const getSimilarProducts = async (productId) => {

    const product = await Product.findById(productId);

    if (!product) {

        return [];

    }

    return await Product.find({

        _id: { $ne: product._id },

        category: product.category

    })

    .sort({

        rating: -1

    })

    .limit(8);

};

// ==========================================
// Budget Recommendation
// ==========================================
export const getBudgetProducts = async (

    budget,

    category,

    purpose

) => {

    const products = await Product.find({

        category,

        price: {

            $lte: budget

        }

    })

    .sort({

        rating: -1,

        price: 1

    });

    if (purpose) {

        return products.filter(product =>

            product.aiTags?.includes(

                purpose.toLowerCase()

            )

        );

    }

    return products;

};