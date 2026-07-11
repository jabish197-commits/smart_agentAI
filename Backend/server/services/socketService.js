import { getIO } from "../socket/socket.js";

// ==========================================
// Send Notification
// ==========================================

export const sendNotification = (

    userId,

    notification

) => {

    const io = getIO();

    io.to(userId.toString()).emit(

        "new_notification",

        notification

    );

};

// ==========================================
// Order Status Update
// ==========================================

export const sendOrderStatus = (

    userId,

    order

) => {

    const io = getIO();

    io.to(userId.toString()).emit(

        "order_status",

        order

    );

};

// ==========================================
// Inventory Update
// ==========================================

export const sendInventoryUpdate = (

    product

) => {

    const io = getIO();

    io.emit(

        "inventory_updated",

        product

    );

};

// ==========================================
// Admin Dashboard Update
// ==========================================

export const sendDashboardUpdate = (

    data

) => {

    const io = getIO();

    io.emit(

        "dashboard_update",

        data

    );

};

// ==========================================
// New Product Added
// ==========================================

export const sendNewProduct = (

    product

) => {

    const io = getIO();

    io.emit(

        "new_product",

        product

    );

};

// ==========================================
// Product Price Changed
// ==========================================

export const sendPriceUpdate = (

    product

) => {

    const io = getIO();

    io.emit(

        "price_updated",

        product

    );

};

// ==========================================
// Coupon Added
// ==========================================

export const sendCoupon = (

    coupon

) => {

    const io = getIO();

    io.emit(

        "new_coupon",

        coupon

    );

};

// ==========================================
// Review Added
// ==========================================

export const sendReview = (

    review

) => {

    const io = getIO();

    io.emit(

        "new_review",

        review

    );

};

// ==========================================
// AI Recommendation
// ==========================================

export const sendRecommendation = (

    userId,

    recommendations

) => {

    const io = getIO();

    io.to(userId.toString()).emit(

        "ai_recommendations",

        recommendations

    );

};

// ==========================================
// Promotional Banner
// ==========================================

export const sendPromotion = (

    promotion

) => {

    const io = getIO();

    io.emit(

        "promotion",

        promotion

    );

};

// ==========================================
// Chat Message (Future)
// ==========================================

export const sendChatMessage = (

    roomId,

    message

) => {

    const io = getIO();

    io.to(roomId).emit(

        "chat_message",

        message

    );

};