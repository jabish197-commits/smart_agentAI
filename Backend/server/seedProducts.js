import fs from "fs";
import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "./config/database.js";
import Product from "./models/Product.js";
import { normalizeProductImages } from "./services/productImageService.js";

dotenv.config();

const importProducts = async () => {
    try {

        await connectDB();

        const products = JSON.parse(
            fs.readFileSync("./products.json", "utf8")
        );

        const productsWithImages = products.map((product) => (
            normalizeProductImages(product)
        ));

        // Delete old products (optional)
        await Product.deleteMany();

        // Insert new products
        await Product.insertMany(productsWithImages);

        console.log("✅ 200 Products Imported Successfully!");

        process.exit();

    } catch (error) {

        console.log(error);

        process.exit(1);

    }
};

importProducts();
