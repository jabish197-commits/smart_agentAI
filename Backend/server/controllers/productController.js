import Product from "../models/Product.js";
import { normalizeProductImages } from "../services/productImageService.js";

// ======================================================
// Create Product
// ======================================================
export const createProduct = async (req, res) => {
    try {

        const product = await Product.create(normalizeProductImages(req.body));

        res.status(201).json({
            success: true,
            message: "Product created successfully.",
            product: normalizeProductImages(product)
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ======================================================
// Get All Products (Pagination)
// ======================================================
export const getProducts = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const totalProducts = await Product.countDocuments();

        const products = await Product.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const productsWithImages = products.map((product) => (
            normalizeProductImages(product)
        ));

        res.status(200).json({

            success: true,

            currentPage: page,

            totalPages: Math.ceil(totalProducts / limit),

            totalProducts,

            products: productsWithImages

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ======================================================
// Get Single Product
// ======================================================
export const getProductById = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({

                success: false,

                message: "Product not found."

            });

        }

        res.status(200).json({

            success: true,

            product: normalizeProductImages(product)

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ======================================================
// Update Product
// ======================================================
export const updateProduct = async (req, res) => {

    try {

        const existingProduct = await Product.findById(req.params.id);

        if (!existingProduct) {

            return res.status(404).json({

                success: false,

                message: "Product not found."

            });

        }

        const productData = normalizeProductImages({

            ...existingProduct.toObject(),

            ...req.body

        });

        const product = await Product.findByIdAndUpdate(

            req.params.id,

            productData,

            {

                new: true,

                runValidators: true

            }

        );

        res.status(200).json({

            success: true,

            message: "Product updated successfully.",

            product: normalizeProductImages(product)

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ======================================================
// Delete Product
// ======================================================
export const deleteProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {

            return res.status(404).json({

                success: false,

                message: "Product not found."

            });

        }

        res.status(200).json({

            success: true,

            message: "Product deleted successfully."

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ======================================================
// Search Products
// ======================================================
export const searchProducts = async (req, res) => {

    try {

        const keyword = req.query.keyword || "";

        const products = await Product.find({

            $or: [

                {
                    name: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    brand: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    category: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        });

        const productsWithImages = products.map((product) => (
            normalizeProductImages(product)
        ));

        res.status(200).json({

            success: true,

            totalProducts: products.length,

            products: productsWithImages

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ======================================================
// Featured Products
// ======================================================
export const getFeaturedProducts = async (req, res) => {

    try {

        const products = await Product.find({

            isFeatured: true

        });

        const productsWithImages = products.map((product) => (
            normalizeProductImages(product)
        ));

        res.status(200).json({

            success: true,

            totalProducts: products.length,

            products: productsWithImages

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ======================================================
// Filter Products
// ======================================================
export const filterProducts = async (req, res) => {

    try {

        const {

            category,

            brand,

            minPrice,

            maxPrice

        } = req.query;

        let filter = {};

        if (category) {

            filter.category = category;

        }

        if (brand) {

            filter.brand = brand;

        }

        if (minPrice || maxPrice) {

            filter.price = {};

            if (minPrice) {

                filter.price.$gte = Number(minPrice);

            }

            if (maxPrice) {

                filter.price.$lte = Number(maxPrice);

            }

        }

        const products = await Product.find(filter);

        const productsWithImages = products.map((product) => (
            normalizeProductImages(product)
        ));

        res.status(200).json({

            success: true,

            totalProducts: products.length,

            products: productsWithImages

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
