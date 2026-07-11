import mongoose from "mongoose";

const imageSearchSchema = new mongoose.Schema({

    user: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User",

        required: true

    },

    imageUrl: {

        type: String,

        required: true

    },

    detectedCategory: {

        type: String,

        default: ""

    },

    detectedBrand: {

        type: String,

        default: ""

    },

    aiDescription: {

        type: String,

        default: ""

    },

    matchedProducts: [

        {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Product"

        }

    ],

    confidence: {

        type: Number,

        default: 0

    }

}, {

    timestamps: true

});

export default mongoose.model(

    "ImageSearch",

    imageSearchSchema

);