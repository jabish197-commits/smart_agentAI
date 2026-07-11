import mongoose from "mongoose";

const voiceHistorySchema = new mongoose.Schema({

    user: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User",

        required: true

    },

    transcript: {

        type: String,

        required: true

    },

    aiResponse: {

        type: String,

        default: ""

    },

    intent: {

        type: String,

        enum: [

            "SEARCH",

            "ADD_TO_CART",

            "BUY_NOW",

            "CHECKOUT",

            "RECOMMEND",

            "UNKNOWN"

        ],

        default: "UNKNOWN"

    },

    detectedProduct: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Product",

        default: null

    },

    language: {

        type: String,

        default: "en"

    },

    confidence: {

        type: Number,

        default: 0

    },

    status: {

        type: String,

        enum: [

            "SUCCESS",

            "FAILED"

        ],

        default: "SUCCESS"

    }

}, {

    timestamps: true

});

export default mongoose.model(

    "VoiceHistory",

    voiceHistorySchema

);