import Product from "../models/Product.js";
import InventoryLog from "../models/InventoryLog.js";

// ==========================================
// Update Inventory
// ==========================================

export const updateInventory = async (

    productId,

    quantity,

    action,

    userId = null

) => {

    const product = await Product.findById(productId);

    if (!product) {

        throw new Error("Product not found.");

    }

    const previousStock = product.stock;

    let newStock = previousStock;

    switch (action) {

        case "ADD":

            newStock += quantity;

            break;

        case "REMOVE":

            if (previousStock < quantity) {

                throw new Error(

                    "Insufficient stock."

                );

            }

            newStock -= quantity;

            break;

        case "UPDATE":

            newStock = quantity;

            break;

        default:

            throw new Error(

                "Invalid inventory action."

            );

    }

    product.stock = newStock;

    await product.save();

    await InventoryLog.create({

        product: product._id,

        action,

        quantity,

        previousStock,

        newStock,

        updatedBy: userId

    });

    return product;

};

// ==========================================
// Auto Reduce Stock After Order
// ==========================================

export const reduceStockAfterOrder = async (

    order

) => {

    for (const item of order.products) {

        await updateInventory(

            item.product,

            item.quantity,

            "REMOVE"

        );

    }

};