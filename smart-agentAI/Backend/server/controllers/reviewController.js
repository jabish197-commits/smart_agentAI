import Review from "../models/Review.js";
import Product from "../models/Product.js";
import { updateProductRating } from "../services/reviewService.js";

// ==========================================
// Add Review
// ==========================================
export const addReview = async (req, res) => {

    try {

        const {

            productId,

            rating,

            comment

        } = req.body;

        const product = await Product.findById(productId);

        if (!product) {

            return res.status(404).json({

                success: false,

                message: "Product not found."

            });

        }

        const alreadyReviewed = await Review.findOne({

            user: req.user.id,

            product: productId

        });

        if (alreadyReviewed) {

            return res.status(400).json({

                success: false,

                message: "You already reviewed this product."

            });

        }

        const review = await Review.create({

            user: req.user.id,

            product: productId,

            rating,

            comment

        });

        await updateProductRating(productId);

        res.status(201).json({

            success: true,

            message: "Review added successfully.",

            review

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Reviews
// ==========================================
export const getReviews = async (req, res) => {

    try {

        const reviews = await Review.find({

            product: req.params.productId

        })

        .populate(

            "user",

            "name email"

        )

        .sort({

            createdAt: -1

        });

        res.status(200).json({

            success: true,

            totalReviews: reviews.length,

            reviews

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Update Review
// ==========================================
export const updateReview = async (req, res) => {

    try {

        const review = await Review.findOne({

            _id: req.params.id,

            user: req.user.id

        });

        if (!review) {

            return res.status(404).json({

                success: false,

                message: "Review not found."

            });

        }

        review.rating = req.body.rating;

        review.comment = req.body.comment;

        await review.save();

        await updateProductRating(review.product);

        res.status(200).json({

            success: true,

            message: "Review updated successfully.",

            review

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Delete Review
// ==========================================
export const deleteReview = async (req, res) => {

    try {

        const review = await Review.findOne({

            _id: req.params.id,

            user: req.user.id

        });

        if (!review) {

            return res.status(404).json({

                success: false,

                message: "Review not found."

            });

        }

        const productId = review.product;

        await review.deleteOne();

        await updateProductRating(productId);

        res.status(200).json({

            success: true,

            message: "Review deleted successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};