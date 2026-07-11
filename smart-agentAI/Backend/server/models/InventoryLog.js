import mongoose from "mongoose";

const inventoryLogSchema = new mongoose.Schema(

    {

        product: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Product",

            required: true

        },

        action: {

            type: String,

            enum: [

                "ADD",

                "REMOVE",

                "UPDATE"

            ],

            required: true

        },

        quantity: {

            type: Number,

            required: true

        },

        previousStock: {

            type: Number,

            required: true

        },

        newStock: {

            type: Number,

            required: true

        },

        updatedBy: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "User"

        }

    },

    {

        timestamps: true

    }

);

export default mongoose.model(

    "InventoryLog",

    inventoryLogSchema

);