import Review from "../models/Review.js";
import Product from "../models/Product.js";

// ==========================================
// Update Product Rating
// ==========================================
export const updateProductRating = async (productId) => {

    const reviews = await Review.find({

        product: productId

    });

    const totalReviews = reviews.length;

    let averageRating = 0;

    if (totalReviews > 0) {

        averageRating =

            reviews.reduce(

                (sum, review) => sum + review.rating,

                0

            ) / totalReviews;

    }

    await Product.findByIdAndUpdate(

        productId,

        {

            rating: Number(

                averageRating.toFixed(1)

            ),

            totalReviews

        }

    );

};