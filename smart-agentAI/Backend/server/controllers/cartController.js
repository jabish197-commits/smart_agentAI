import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

// ==========================================
// Add Product To Cart
// ==========================================
export const addToCart = async (req, res) => {

    try {

        const userId = req.user.id;

        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);

        if (!product) {

            return res.status(404).json({

                success: false,

                message: "Product not found."

            });

        }

        const existingCart = await Cart.findOne({

            user: userId,

            product: productId

        });

        if (existingCart) {

            existingCart.quantity += quantity || 1;

            await existingCart.save();

            return res.status(200).json({

                success: true,

                message: "Cart updated successfully.",

                cart: existingCart

            });

        }

        const cart = await Cart.create({

            user: userId,

            product: productId,

            quantity: quantity || 1

        });

        res.status(201).json({

            success: true,

            message: "Product added to cart.",

            cart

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
// Get User Cart
// ==========================================
export const getCart = async (req, res) => {

    try {

        const userId = req.user.id;

        const cart = await Cart.find({

            user: userId

        }).populate("product");

        let totalPrice = 0;

        let totalItems = 0;

        cart.forEach(item => {

            totalItems += item.quantity;

            totalPrice += item.quantity * item.product.price;

        });

        res.status(200).json({

            success: true,

            totalItems,

            totalPrice,

            cart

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
// Update Quantity
// ==========================================
export const updateCart = async (req, res) => {

    try {

        const { quantity } = req.body;

        const cart = await Cart.findById(req.params.id);

        if (!cart) {

            return res.status(404).json({

                success: false,

                message: "Cart item not found."

            });

        }

        cart.quantity = quantity;

        await cart.save();

        res.status(200).json({

            success: true,

            message: "Quantity updated.",

            cart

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
// Remove Product
// ==========================================
export const removeCartItem = async (req, res) => {

    try {

        const cart = await Cart.findByIdAndDelete(req.params.id);

        if (!cart) {

            return res.status(404).json({

                success: false,

                message: "Cart item not found."

            });

        }

        res.status(200).json({

            success: true,

            message: "Product removed from cart."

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
// Clear Cart
// ==========================================
export const clearCart = async (req, res) => {

    try {

        await Cart.deleteMany({

            user: req.user.id

        });

        res.status(200).json({

            success: true,

            message: "Cart cleared successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};