import mongoose from "mongoose";

// ==========================================
// Chat Message Schema
// ==========================================

const chatMessageSchema = new mongoose.Schema(

    {

        role: {

            type: String,

            enum: [

                "user",

                "assistant"

            ],

            required: true

        },

        content: {

            type: String,

            required: true,

            trim: true

        },

        products: [

            {

                type: mongoose.Schema.Types.ObjectId,

                ref: "Product"

            }

        ],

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
// Chat Memory Schema
// ==========================================

const chatMemorySchema = new mongoose.Schema(

    {

        user: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "User",

            required: true

        },

        sessionId: {

            type: String,

            default: "default",

            trim: true

        },

        title: {

            type: String,

            default: "Shopping Chat",

            trim: true

        },

        messages: [

            chatMessageSchema

        ],

        summary: {

            type: String,

            default: "",

            trim: true

        },

        lastMessageAt: {

            type: Date,

            default: Date.now

        }

    },

    {

        timestamps: true

    }

);

chatMemorySchema.index({

    user: 1,

    sessionId: 1

}, {

    unique: true

});

export default mongoose.model("ChatMemory", chatMemorySchema);
