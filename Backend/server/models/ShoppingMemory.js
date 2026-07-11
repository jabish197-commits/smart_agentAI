import mongoose from "mongoose";

// ==========================================
// Shopping Memory Preference Schema
// ==========================================

const preferenceSchema = new mongoose.Schema(

    {

        name: {

            type: String,

            required: true,

            trim: true

        },

        score: {

            type: Number,

            default: 1,

            min: 0

        }

    },

    {

        _id: false

    }

);

// ==========================================
// Shopping Memory Interaction Schema
// ==========================================

const interactionSchema = new mongoose.Schema(

    {

        product: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Product",

            required: true

        },

        action: {

            type: String,

            enum: [

                "viewed",

                "searched",

                "cart",

                "wishlist",

                "ordered"

            ],

            required: true

        },

        weight: {

            type: Number,

            default: 1,

            min: 1

        },

        createdAt: {

            type: Date,

            default: Date.now

        }

    },

    {

        _id: false

    }

);

// ==========================================
// Shopping Memory Schema
// ==========================================

const shoppingMemorySchema = new mongoose.Schema(

    {

        user: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "User",

            required: true,

            unique: true

        },

        favoriteCategories: [

            preferenceSchema

        ],

        favoriteBrands: [

            preferenceSchema

        ],

        preferredBudget: {

            min: {

                type: Number,

                default: 0,

                min: 0

            },

            max: {

                type: Number,

                default: 0,

                min: 0

            }

        },

        recentInteractions: [

            interactionSchema

        ],

        aiSummary: {

            type: String,

            default: "",

            trim: true

        },

        lastAnalyzedAt: {

            type: Date,

            default: null

        }

    },

    {

        timestamps: true

    }

);

export default mongoose.model("ShoppingMemory", shoppingMemorySchema);
