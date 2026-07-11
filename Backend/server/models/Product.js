import mongoose from "mongoose";

const productSchema = new mongoose.Schema(

    {

        name: {
            type: String,
            required: true,
            trim: true
        },

        brand: {
            type: String,
            required: true
        },

        category: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        images: [
            {
                type: String
            }
        ],

        price: {
            type: Number,
            required: true
        },

        originalPrice: {
            type: Number,
            default: 0
        },

        discount: {
            type: Number,
            default: 0
        },

        rating: {
            type: Number,
            default: 0
        },

        totalReviews: {
            type: Number,
            default: 0
        },

        stock: {
            type: Number,
            default: 0
        },

        seller: {
            type: String,
            default: ""
        },

        specifications: {
            type: Object,
            default: {}
        },

        aiTags: [
            {
                type: String
            }
        ],

        platforms: [

            {

                name: String,

                url: String,

                price: Number

            }

        ],

        isFeatured: {
            type: Boolean,
            default: false
        }

    },

    {

        timestamps: true

    }

);

export default mongoose.model("Product", productSchema);