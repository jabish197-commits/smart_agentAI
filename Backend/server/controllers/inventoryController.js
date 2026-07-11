import Product from "../models/Product.js";
import InventoryLog from "../models/InventoryLog.js";
import {

    updateInventory

} from "../services/inventoryService.js";

// Get Inventory
export const getInventory = async (req, res) => {

    try {

        const products = await Product.find();

        res.json({

            success: true,

            totalProducts: products.length,

            products

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// Low Stock
export const lowStock = async (req, res) => {

    try {

        const products = await Product.find({

            stock: {

                $lt: 10

            }

        });

        res.json({

            success: true,

            products

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// Update Stock
export const updateStock = async (req, res) => {

    try {

        const product = await updateInventory(

            req.params.id,

            req.body.quantity,

            req.body.action,

            req.user.id

        );

        res.json({

            success: true,

            product

        });

    }

    catch (error) {

        res.status(400).json({

            success: false,

            message: error.message

        });

    }

};

// Inventory History
export const inventoryHistory = async (

    req,

    res

) => {

    try {

        const logs = await InventoryLog.find()

            .populate(

                "product",

                "name"

            )

            .populate(

                "updatedBy",

                "name"

            )

            .sort({

                createdAt: -1

            });

        res.json({

            success: true,

            totalLogs: logs.length,

            logs

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};