import Wishlist from "../models/Wishlist.js";
import Product from "../models/Product.js";

// ==========================================
// Add Product To Wishlist
// ==========================================
export const addToWishlist = async (req, res) => {

    try {

        const userId = req.user.id;

        const { productId } = req.body;

        const product = await Product.findById(productId);

        if (!product) {

            return res.status(404).json({

                success: false,

                message: "Product not found."

            });

        }

        const exists = await Wishlist.findOne({

            user: userId,

            product: productId

        });

        if (exists) {

            return res.status(400).json({

                success: false,

                message: "Product already in wishlist."

            });

        }

        const wishlist = await Wishlist.create({

            user: userId,

            product: productId

        });

        res.status(201).json({

            success: true,

            message: "Added to wishlist.",

            wishlist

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
// Get Wishlist
// ==========================================
export const getWishlist = async (req, res) => {

    try {

        const userId = req.user.id;

        const wishlist = await Wishlist.find({

            user: userId

        }).populate("product");

        res.status(200).json({

            success: true,

            totalItems: wishlist.length,

            wishlist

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
// Remove Wishlist Item
// ==========================================
export const removeWishlist = async (req, res) => {

    try {

        const wishlist = await Wishlist.findByIdAndDelete(

            req.params.id

        );

        if (!wishlist) {

            return res.status(404).json({

                success: false,

                message: "Wishlist item not found."

            });

        }

        res.status(200).json({

            success: true,

            message: "Removed from wishlist."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};