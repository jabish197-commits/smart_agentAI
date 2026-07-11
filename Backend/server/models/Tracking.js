import mongoose from "mongoose";

const trackingSchema = new mongoose.Schema({

    order: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Order",

        required: true,

        unique: true

    },

    trackingNumber: {

        type: String,

        required: true,

        unique: true

    },

    currentStatus: {

        type: String,

        enum: [

            "Pending",

            "Confirmed",

            "Packed",

            "Shipped",

            "Out for Delivery",

            "Delivered",

            "Cancelled"

        ],

        default: "Pending"

    },

    estimatedDelivery: {

        type: Date

    },

    history: [

        {

            status: {

                type: String

            },

            message: {

                type: String

            },

            location: {

                type: String,

                default: ""

            },

            updatedAt: {

                type: Date,

                default: Date.now

            }

        }

    ]

},

{

    timestamps: true

});

export default mongoose.model("Tracking", trackingSchema);