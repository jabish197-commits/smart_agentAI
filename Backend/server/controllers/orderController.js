import {
    createOrderService,
    getUserOrdersService,
    getOrderByIdService,
    updateOrderStatusService,
    cancelOrderService
} from "../services/orderService.js";

import { createNotification } from "../services/notificationService.js";

// ==========================================
// Create Order
// ==========================================

export const createOrder = async (req, res) => {

    try {

        const order = await createOrderService(

            req.user.id,

            req.body

        );

        await createNotification(

            req.user.id,

            "Order Placed",

            `Your order ${order.orderNumber} has been placed successfully.`,

            "ORDER",

            {

                orderId: order._id

            }

        );

        return res.status(201).json({

            success: true,

            message: "Order placed successfully.",

            order

        });

    }

    catch (error) {

        console.error("CREATE ORDER ERROR:", error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get My Orders
// ==========================================

export const getMyOrders = async (req, res) => {

    try {

        const orders = await getUserOrdersService(

            req.user.id

        );

        return res.status(200).json({

            success: true,

            totalOrders: orders.length,

            orders

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Order By ID
// ==========================================

export const getOrderById = async (req, res) => {

    try {

        const order = await getOrderByIdService(

            req.params.id

        );

        return res.status(200).json({

            success: true,

            order

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Update Order Status
// ==========================================

export const updateOrderStatus = async (req, res) => {

    try {

        const { status } = req.body;

        const order = await updateOrderStatusService(

            req.params.id,

            status

        );

        await createNotification(

            order.user,

            `Order ${status}`,

            `Your order ${order.orderNumber} is now ${status}.`,

            "ORDER",

            {

                orderId: order._id

            }

        );

        return res.status(200).json({

            success: true,

            message: "Order status updated successfully.",

            order

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Cancel Order
// ==========================================

export const cancelOrder = async (req, res) => {

    try {

        const order = await cancelOrderService(

            req.params.id,

            req.body.reason

        );

        await createNotification(

            order.user,

            "Order Cancelled",

            `Your order ${order.orderNumber} has been cancelled.`,

            "ORDER",

            {

                orderId: order._id

            }

        );

        return res.status(200).json({

            success: true,

            message: "Order cancelled successfully.",

            order

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};