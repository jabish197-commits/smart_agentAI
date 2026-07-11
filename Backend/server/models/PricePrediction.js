import mongoose from "mongoose";

const priceHistorySchema = new mongoose.Schema({

    price: {
        type: Number,
        required: true
    },

    source: {
        type: String,
        default: "Internal"
    },

    recordedAt: {
        type: Date,
        default: Date.now
    }

});

const pricePredictionSchema = new mongoose.Schema({

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
        unique: true
    },

    currentPrice: {
        type: Number,
        required: true
    },

    predictedPrice: {
        type: Number,
        required: true
    },

    predictedChange: {
        type: Number,
        default: 0
    },

    trend: {
        type: String,
        enum: [
            "UP",
            "DOWN",
            "STABLE"
        ],
        default: "STABLE"
    },

    recommendation: {
        type: String,
        enum: [
            "BUY_NOW",
            "WAIT"
        ],
        default: "BUY_NOW"
    },

    confidence: {
        type: Number,
        default: 80
    },

    predictionDays: {
        type: Number,
        default: 30
    },

    lowestExpectedPrice: {
        type: Number,
        default: 0
    },

    highestExpectedPrice: {
        type: Number,
        default: 0
    },

    priceHistory: [priceHistorySchema],

    aiModel: {
        type: String,
        default: "SmartBuyAI-v1"
    }

}, {

    timestamps: true

});

export default mongoose.model(
    "PricePrediction",
    pricePredictionSchema
);