import Razorpay from "razorpay";
import crypto from "crypto";
import Order from "../models/Order.js";
import { createNotification } from "../services/notificationService.js";

let razorpay = null;

// Initialize Razorpay only if keys are available
if (
    process.env.RAZORPAY_KEY_ID &&
    process.env.RAZORPAY_KEY_SECRET &&
    process.env.RAZORPAY_KEY_ID.startsWith("rzp_")
) {

    razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET
    });

    console.log("✅ Razorpay Initialized");

} else {

    console.log("⚠ Razorpay Keys Not Found. Payment APIs Disabled.");

}

// ==========================================
// Create Razorpay Order
// ==========================================
export const createPaymentOrder = async (req, res) => {

    try {

        if (!razorpay) {

            return res.status(500).json({
                success: false,
                message: "Razorpay is not configured. Please add valid API keys in the .env file."
            });

        }

        const { orderId } = req.body;

        const order = await Order.findById(orderId);

        if (!order) {

            return res.status(404).json({
                success: false,
                message: "Order not found."
            });

        }

        const options = {

            amount: order.totalAmount * 100,

            currency: "INR",

            receipt: order._id.toString()

        };

        const razorpayOrder = await razorpay.orders.create(options);

        res.status(200).json({

            success: true,

            razorpayOrder

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Verify Payment
// ==========================================
export const verifyPayment = async (req, res) => {

    try {

        if (!process.env.RAZORPAY_KEY_SECRET) {

            return res.status(500).json({
                success: false,
                message: "Razorpay is not configured."
            });

        }

        const {

            razorpay_order_id,

            razorpay_payment_id,

            razorpay_signature,

            orderId

        } = req.body;

        const generatedSignature = crypto

            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)

            .update(razorpay_order_id + "|" + razorpay_payment_id)

            .digest("hex");

        if (generatedSignature !== razorpay_signature) {

            return res.status(400).json({

                success: false,

                message: "Payment verification failed."

            });

        }

        const order = await Order.findById(orderId);

        if (!order) {

            return res.status(404).json({

                success: false,

                message: "Order not found."

            });

        }

        order.paymentStatus = "Paid";

        await order.save();
        await createNotification(

    order.user,

    "Payment Successful",

    "Your payment has been received successfully.",

    "PAYMENT",

    {

        orderId: order._id

    }

);

        res.status(200).json({

            success: true,

            message: "Payment verified successfully.",

            order

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Payment History
// ==========================================
export const paymentHistory = async (req, res) => {

    try {

        const orders = await Order.find({

            user: req.user.id,

            paymentStatus: "Paid"

        }).sort({

            createdAt: -1

        });

        res.status(200).json({

            success: true,

            totalPayments: orders.length,

            orders

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};