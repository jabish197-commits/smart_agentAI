import Tracking from "../models/Tracking.js";
import Order from "../models/Order.js";
import { createNotification } from "./notificationService.js";

// ==========================================
// Generate Tracking Number
// ==========================================

export const generateTrackingNumber = () => {

    return "TRK" + Date.now();

};

// ==========================================
// Create Tracking
// ==========================================

export const createTracking = async (orderId) => {

    const order = await Order.findById(orderId);

    if (!order) {

        throw new Error("Order not found.");

    }

    const tracking = await Tracking.create({

        order: order._id,

        trackingNumber: generateTrackingNumber(),

        currentStatus: "Pending",

        estimatedDelivery: new Date(

            Date.now() + 7 * 24 * 60 * 60 * 1000

        ),

        history: [

            {

                status: "Pending",

                message: "Order has been placed successfully.",

                location: "Warehouse"

            }

        ]

    });

    order.trackingNumber = tracking.trackingNumber;

    await order.save();

    return tracking;

};

// ==========================================
// Get Tracking By Order ID
// ==========================================

export const getTrackingByOrder = async (orderId) => {

    return await Tracking.findOne({

        order: orderId

    }).populate("order");

};

// ==========================================
// Get Tracking By Tracking Number
// ==========================================

export const getTrackingByNumber = async (trackingNumber) => {

    return await Tracking.findOne({

        trackingNumber

    }).populate("order");

};

// ==========================================
// Update Tracking Status
// ==========================================

export const updateTrackingStatus = async (

    trackingId,

    status,

    message,

    location

) => {

    const tracking = await Tracking.findById(trackingId)

        .populate("order");

    if (!tracking) {

        throw new Error("Tracking not found.");

    }

    tracking.currentStatus = status;

    tracking.history.push({

        status,

        message,

        location

    });

    await tracking.save();

    await Order.findByIdAndUpdate(

        tracking.order._id,

        {

            orderStatus: status

        }

    );

    await createNotification(

        tracking.order.user,

        "Order Update",

        message,

        "ORDER",

        {

            orderId: tracking.order._id

        }

    );

    return tracking;

};

// ==========================================
// Get Tracking History
// ==========================================

export const getTrackingHistory = async (trackingId) => {

    const tracking = await Tracking.findById(trackingId);

    if (!tracking) {

        throw new Error("Tracking not found.");

    }

    return tracking.history;

};

// ==========================================
// Cancel Tracking
// ==========================================

export const cancelTracking = async (trackingId) => {

    return await updateTrackingStatus(

        trackingId,

        "Cancelled",

        "Your order has been cancelled.",

        "Warehouse"

    );

};