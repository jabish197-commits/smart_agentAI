import crypto from "crypto";
import razorpay from "../config/razorpay.js";
import Order from "../models/Order.js";
import { createNotification } from "./notificationService.js";

// ==========================================
// Create Razorpay Order
// ==========================================

export const createRazorpayOrderService = async (orderId) => {

    const order = await Order.findById(orderId);

    if (!order) {
        throw new Error("Order not found.");
    }

    if (order.paymentStatus === "Paid") {
        throw new Error("Order is already paid.");
    }

    const options = {

        amount: Math.round(order.totalAmount * 100),

        currency: "INR",

        receipt: order._id.toString(),

        payment_capture: 1

    };

    const razorpayOrder = await razorpay.orders.create(options);

    order.razorpayOrderId = razorpayOrder.id;

    await order.save();

    return {

        key: process.env.RAZORPAY_KEY_ID,

        orderId: razorpayOrder.id,

        amount: razorpayOrder.amount,

        currency: razorpayOrder.currency

    };

};

// ==========================================
// Verify Razorpay Payment
// ==========================================

export const verifyPaymentService = async (paymentData) => {

    const {

        razorpay_order_id,

        razorpay_payment_id,

        razorpay_signature

    } = paymentData;

    const generatedSignature = crypto

        .createHmac(

            "sha256",

            process.env.RAZORPAY_KEY_SECRET

        )

        .update(

            razorpay_order_id + "|" + razorpay_payment_id

        )

        .digest("hex");

    if (generatedSignature !== razorpay_signature) {

        throw new Error("Payment verification failed.");

    }

    const order = await Order.findOne({

        razorpayOrderId: razorpay_order_id

    });

    if (!order) {

        throw new Error("Order not found.");

    }

    order.paymentStatus = "Paid";

    order.paymentMethod = "Razorpay";

    order.razorpayPaymentId = razorpay_payment_id;

    order.orderStatus = "Confirmed";

    await order.save();

    await createNotification(

        order.user,

        "Payment Successful",

        `Payment received for Order #${order._id}`,

        "PAYMENT",

        {

            orderId: order._id

        }

    );

    return order;

};

// ==========================================
// Get Payment Details
// ==========================================

export const getPaymentDetailsService = async (orderId) => {

    const order = await Order.findById(orderId);

    if (!order) {

        throw new Error("Order not found.");

    }

    return {

        orderId: order._id,

        totalAmount: order.totalAmount,

        paymentMethod: order.paymentMethod,

        paymentStatus: order.paymentStatus,

        razorpayOrderId: order.razorpayOrderId,

        razorpayPaymentId: order.razorpayPaymentId

    };

};

// ==========================================
// Refund Payment (Placeholder)
// ==========================================

export const refundPaymentService = async (orderId) => {

    const order = await Order.findById(orderId);

    if (!order) {

        throw new Error("Order not found.");

    }

    if (order.paymentStatus !== "Paid") {

        throw new Error("Only paid orders can be refunded.");

    }

    /*
        Razorpay Refund API
        Add here later:
        await razorpay.payments.refund(...)
    */

    order.paymentStatus = "Refunded";

    await order.save();

    await createNotification(

        order.user,

        "Refund Successful",

        `Refund initiated for Order #${order._id}`,

        "PAYMENT",

        {

            orderId: order._id

        }

    );

    return order;

};