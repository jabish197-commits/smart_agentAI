import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true
        },

        message: {
            type: String,
            required: true
        },

        type: {
            type: String,
            enum: [
                "ORDER",
                "PAYMENT",
                "COUPON",
                "INVENTORY",
                "SYSTEM",
                "REVIEW"
            ],
            default: "SYSTEM"
        },

        isRead: {
            type: Boolean,
            default: false
        },

        data: {
            type: Object,
            default: {}
        }

    },
    {
        timestamps: true
    }
);

export default mongoose.model(
    "Notification",
    notificationSchema
);