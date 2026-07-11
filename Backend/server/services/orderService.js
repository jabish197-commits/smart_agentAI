import Order from "../models/Order.js";
import Product from "../models/Product.js";

// ==========================================
// Generate Order Number
// ==========================================

const generateOrderNumber = () => {

    const random = Math.floor(100000 + Math.random() * 900000);

    return `ORD-${Date.now()}-${random}`;

};

// ==========================================
// Create Order
// ==========================================

export const createOrderService = async (userId, orderData) => {

    const {

        products,

        shippingAddress,

        paymentMethod = "Cash on Delivery"

    } = orderData;

    if (!products || products.length === 0) {

        throw new Error("Order must contain at least one product.");

    }

    let subtotal = 0;

    const orderedProducts = [];

    // ===============================
    // Validate Products
    // ===============================

    for (const item of products) {

        const product = await Product.findById(item.product);

        if (!product) {

            throw new Error("Product not found.");

        }

        if (product.stock < item.quantity) {

            throw new Error(`${product.name} is out of stock.`);

        }

        const itemSubtotal = product.price * item.quantity;

        subtotal += itemSubtotal;

        orderedProducts.push({

            product: product._id,

            name: product.name,

            image: product.images?.[0] || "",

            quantity: item.quantity,

            price: product.price,

            subtotal: itemSubtotal

        });

    }

    // ===============================
    // Discount / Shipping / Tax
    // ===============================

    const discount = 0;

    const shippingCharge = subtotal >= 500 ? 0 : 50;

    const tax = Math.round(subtotal * 0.05);

    const totalAmount =

        subtotal -

        discount +

        shippingCharge +

        tax;

    // ===============================
    // Reduce Inventory
    // ===============================

    for (const item of orderedProducts) {

        await Product.findByIdAndUpdate(

            item.product,

            {

                $inc: {

                    stock: -item.quantity,

                    sold: item.quantity

                }

            }

        );

    }

    // ===============================
    // Create Order
    // ===============================

    const order = await Order.create({

        orderNumber: generateOrderNumber(),

        user: userId,

        products: orderedProducts,

        shippingAddress,

        paymentMethod,

        subtotal,

        discount,

        shippingCharge,

        tax,

        totalAmount,

        timeline: [

            {

                status: "Pending",

                message: "Order placed successfully."

            }

        ]

    });

    return order.populate("products.product");

};

// ==========================================
// Get User Orders
// ==========================================

export const getUserOrdersService = async (userId) => {

    return await Order.find({

        user: userId

    })

    .populate("products.product")

    .sort({

        createdAt: -1

    });

};

// ==========================================
// Get Order By ID
// ==========================================

export const getOrderByIdService = async (orderId) => {

    const order = await Order.findById(orderId)

        .populate("products.product")

        .populate("user");

    if (!order) {

        throw new Error("Order not found.");

    }

    return order;

};

// ==========================================
// Update Order Status
// ==========================================

export const updateOrderStatusService = async (

    orderId,

    status

) => {

    const order = await Order.findById(orderId);

    if (!order) {

        throw new Error("Order not found.");

    }

    order.orderStatus = status;

    order.timeline.push({

        status,

        message: `Order ${status}`

    });

    if (status === "Delivered") {

        order.deliveredAt = new Date();

    }

    await order.save();

    return order;

};

// ==========================================
// Cancel Order
// ==========================================

export const cancelOrderService = async (

    orderId,

    reason = ""

) => {

    const order = await Order.findById(orderId);

    if (!order) {

        throw new Error("Order not found.");

    }

    if (order.orderStatus === "Cancelled") {

        throw new Error("Order already cancelled.");

    }

    // Restore Stock

    for (const item of order.products) {

        await Product.findByIdAndUpdate(

            item.product,

            {

                $inc: {

                    stock: item.quantity,

                    sold: -item.quantity

                }

            }

        );

    }

    order.orderStatus = "Cancelled";

    order.cancelledReason = reason;

    order.timeline.push({

        status: "Cancelled",

        message: reason || "Order cancelled."

    });

    await order.save();

    return order;

};