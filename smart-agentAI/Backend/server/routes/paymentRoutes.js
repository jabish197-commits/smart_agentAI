import mongoose from "mongoose";

// ==========================================
// Ordered Product Schema
// ==========================================

const orderedProductSchema = new mongoose.Schema({

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    name: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: ""
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    price: {
        type: Number,
        required: true
    },

    subtotal: {
        type: Number,
        required: true
    }

});

// ==========================================
// Timeline Schema
// ==========================================

const timelineSchema = new mongoose.Schema({

    status: {
        type: String,
        required: true
    },

    message: {
        type: String,
        default: ""
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

// ==========================================
// Main Order Schema
// ==========================================

const orderSchema = new mongoose.Schema({

    orderNumber: {
        type: String,
        unique: true,
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    products: [orderedProductSchema],

    shippingAddress: {

        fullName: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            required: true
        },

        address: {
            type: String,
            required: true
        },

        city: {
            type: String,
            required: true
        },

        state: {
            type: String,
            required: true
        },

        pincode: {
            type: String,
            required: true
        }

    },

    paymentMethod: {
        type: String,
        enum: [
            "Cash on Delivery",
            "Razorpay"
        ],
        default: "Cash on Delivery"
    },

    paymentStatus: {
        type: String,
        enum: [
            "Pending",
            "Paid",
            "Failed",
            "Refunded"
        ],
        default: "Pending"
    },

    razorpayOrderId: {
        type: String,
        default: ""
    },

    razorpayPaymentId: {
        type: String,
        default: ""
    },

    subtotal: {
        type: Number,
        required: true
    },

    discount: {
        type: Number,
        default: 0
    },

    shippingCharge: {
        type: Number,
        default: 0
    },

    tax: {
        type: Number,
        default: 0
    },

    totalAmount: {
        type: Number,
        required: true
    },

    orderStatus: {
        type: String,
        enum: [
            "Pending",
            "Confirmed",
            "Packed",
            "Shipped",
            "Out for Delivery",
            "Delivered",
            "Cancelled",
            "Returned"
        ],
        default: "Pending"
    },

    trackingNumber: {
        type: String,
        default: ""
    },

    estimatedDelivery: {
        type: Date,
        default: null
    },

    deliveredAt: {
        type: Date,
        default: null
    },

    cancelledReason: {
        type: String,
        default: ""
    },

    notes: {
        type: String,
        default: ""
    },

    timeline: {
        type: [timelineSchema],
        default: [
            {
                status: "Pending",
                message: "Order has been placed."
            }
        ]
    }

}, {
    timestamps: true
});

// ==========================================
// Auto Generate Order Number
// ==========================================

orderSchema.pre("validate", function (next) {

    if (!this.orderNumber) {

        this.orderNumber =
            "ORD-" +
            Date.now() +
            "-" +
            Math.floor(Math.random() * 1000);

    }

    next();

});

// ==========================================
// Export Order Model Safely
// ==========================================

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);

export default Order;