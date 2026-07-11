import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
    {
        code: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        discountType: {
            type: String,
            enum: ["Flat", "Percentage"],
            default: "Flat"
        },

        discountValue: {
            type: Number,
            required: true
        },

        minimumAmount: {
            type: Number,
            default: 0
        },

        maximumDiscount: {
            type: Number,
            default: 0
        },

        expiryDate: {
            type: Date,
            required: true
        },

        usageLimit: {
            type: Number,
            default: 100
        },

        usedCount: {
            type: Number,
            default: 0
        },

        usersUsed: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        ],

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model("Coupon", couponSchema);