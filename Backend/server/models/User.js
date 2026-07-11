import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({

    fullName: {
        type: String,
        default: ""
    },

    phone: {
        type: String,
        default: ""
    },

    address: {
        type: String,
        default: ""
    },

    city: {
        type: String,
        default: ""
    },

    state: {
        type: String,
        default: ""
    },

    pincode: {
        type: String,
        default: ""
    },

    country: {
        type: String,
        default: "India"
    }

}, { _id: false });

const notificationSchema = new mongoose.Schema({

    orderUpdates: {
        type: Boolean,
        default: true
    },

    promotions: {
        type: Boolean,
        default: true
    },

    offers: {
        type: Boolean,
        default: true
    },

    email: {
        type: Boolean,
        default: true
    },

    push: {
        type: Boolean,
        default: true
    }

}, { _id: false });

const userSchema = new mongoose.Schema({

    fullName: {

        type: String,

        required: true,

        trim: true

    },

    email: {

        type: String,

        required: true,

        unique: true,

        lowercase: true,

        trim: true

    },

    password: {

        type: String,

        required: true

    },

    phone: {

        type: String,

        default: ""

    },

    profileImage: {

        type: String,

        default: ""

    },

    role: {

        type: String,

        enum: [

            "user",

            "seller",

            "admin"

        ],

        default: "user"

    },

    walletBalance: {

        type: Number,

        default: 0

    },

    rewardPoints: {

        type: Number,

        default: 0

    },

    emailVerified: {

        type: Boolean,

        default: false

    },

    otp: {

        type: String,

        default: ""

    },

    otpExpire: {

        type: Date

    },

    resetPasswordToken: {

        type: String,

        default: ""

    },

    resetPasswordExpire: {

        type: Date

    },

    address: [addressSchema],

    wishlist: [

        {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Product"

        }

    ],

    recentlyViewed: [

        {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Product"

        }

    ],

    notificationSettings: {

        type: notificationSchema,

        default: () => ({})

    },

    aiPreferences: [

        {

            type: String

        }

    ],

    lastLogin: {

        type: Date

    },

    isBlocked: {

        type: Boolean,

        default: false

    }

},

{

    timestamps: true

});

export default mongoose.model("User", userSchema);