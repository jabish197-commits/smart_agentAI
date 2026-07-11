import {

    getCheapestPrice,

    findCheapestProducts,

    syncMarketPrices

} from "../services/cheapestPriceService.js";

// ==========================================
// Get Cheapest Price
// ==========================================

export const cheapestPrice = async (req, res) => {

    try {

        const { productId } = req.params;

        if (!productId) {

            return res.status(400).json({

                success: false,

                message: "Product id is required."

            });

        }

        const result = await getCheapestPrice(

            productId

        );

        return res.status(200).json({

            success: true,

            message: "Cheapest price found successfully.",

            result

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Cheapest Products
// ==========================================

export const cheapestProducts = async (req, res) => {

    try {

        const result = await findCheapestProducts(

            req.query

        );

        return res.status(200).json({

            success: true,

            totalProducts: result.totalProducts,

            products: result.products

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Sync Product Market Prices
// ==========================================

export const syncProductPrices = async (req, res) => {

    try {

        const result = await syncMarketPrices(

            req.body

        );

        return res.status(200).json({

            success: true,

            message: "Product prices synced successfully.",

            result

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
