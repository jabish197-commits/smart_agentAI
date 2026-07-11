import Product from "../models/Product.js";
import ImageSearch from "../models/ImageSearch.js";

// ==========================================
// AI Image Search
// ==========================================

export const searchByImage = async (

    userId,

    imageUrl,

    category = "",

    brand = ""

) => {

    let query = {};

    if (category) {

        query.category = {

            $regex: category,

            $options: "i"

        };

    }

    if (brand) {

        query.brand = {

            $regex: brand,

            $options: "i"

        };

    }

    const products = await Product.find(query).limit(20);

    const search = await ImageSearch.create({

        user: userId,

        imageUrl,

        detectedCategory: category,

        detectedBrand: brand,

        aiDescription: "AI detected product",

        matchedProducts: products.map(

            p => p._id

        ),

        confidence: 90

    });

    return {

        search,

        products

    };

};