import transporter from "../config/mail.js";

import welcomeTemplate from "../templates/welcomeTemplate.js";
import otpTemplate from "../templates/otpTemplate.js";
import resetPasswordTemplate from "../templates/resetPasswordTemplate.js";
import orderTemplate from "../templates/orderTemplate.js";

// ==========================================
// Send Email
// ==========================================

export const sendEmail = async (

    to,
    subject,
    html

) => {

    try {

        const mailOptions = {

            from: process.env.EMAIL_FROM,

            to,

            subject,

            html

        };

        const info = await transporter.sendMail(mailOptions);

        console.log("====================================");
        console.log("✅ Email Sent Successfully");
        console.log("To:", to);
        console.log("Subject:", subject);
        console.log("Message ID:", info.messageId);
        console.log("====================================");

        return info;

    }

    catch (error) {

        console.log("====================================");
        console.log("❌ Email Sending Failed");
        console.log(error.message);
        console.log("====================================");

        throw error;

    }

};

// ==========================================
// Welcome Email
// ==========================================

export const sendWelcomeEmail = async (

    user

) => {

    const html = welcomeTemplate(user);

    return await sendEmail(

        user.email,

        "🎉 Welcome to SmartBuy AI",

        html

    );

};

// ==========================================
// OTP Email
// ==========================================

export const sendOTPEmail = async (

    email,

    otp

) => {

    const html = otpTemplate(otp);

    return await sendEmail(

        email,

        "Your OTP Verification Code",

        html

    );

};

// ==========================================
// Reset Password Email
// ==========================================

export const sendResetPasswordEmail = async (

    email,

    resetLink

) => {

    const html = resetPasswordTemplate(resetLink);

    return await sendEmail(

        email,

        "Reset Your Password",

        html

    );

};

// ==========================================
// Order Confirmation Email
// ==========================================

export const sendOrderEmail = async (

    user,

    order

) => {

    const html = orderTemplate(

        user,

        order

    );

    return await sendEmail(

        user.email,

        "Your Order Confirmation",

        html

    );

};

// ==========================================
// Order Shipped Email
// ==========================================

export const sendOrderShippedEmail = async (

    user,

    order

) => {

    return await sendEmail(

        user.email,

        "📦 Your Order Has Been Shipped",

        `
        <h2>Hello ${user.fullName}</h2>

        <p>Your order <b>#${order._id}</b> has been shipped.</p>

        <p>You can track your order from your SmartBuy AI account.</p>

        <br>

        <h3>Thank you for shopping with us ❤️</h3>
        `

    );

};

// ==========================================
// Order Delivered Email
// ==========================================

export const sendOrderDeliveredEmail = async (

    user,

    order

) => {

    return await sendEmail(

        user.email,

        "✅ Order Delivered",

        `
        <h2>Hello ${user.fullName}</h2>

        <p>Your order <b>#${order._id}</b> has been delivered successfully.</p>

        <p>We hope you enjoy your purchase.</p>

        <br>

        <h3>Thank you for choosing SmartBuy AI ❤️</h3>
        `

    );

};

// ==========================================
// Promotional Email
// ==========================================

export const sendPromotionEmail = async (

    email,

    title,

    message

) => {

    return await sendEmail(

        email,

        title,

        `
        <h2>${title}</h2>

        <p>${message}</p>

        <br>

        <p>Visit SmartBuy AI to explore exciting offers.</p>
        `

    );

};