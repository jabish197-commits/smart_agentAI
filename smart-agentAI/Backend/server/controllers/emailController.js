import {

    sendWelcomeEmail,

    sendOTPEmail,

    sendResetPasswordEmail,

    sendOrderEmail,

    sendPromotionEmail

} from "../services/emailService.js";

// ==========================================
// Welcome Email
// ==========================================

export const welcomeEmail = async (req, res) => {

    try {

        const { fullName, email } = req.body;

        if (!fullName || !email) {

            return res.status(400).json({

                success: false,

                message: "Full name and email are required."

            });

        }

        await sendWelcomeEmail({

            fullName,

            email

        });

        res.status(200).json({

            success: true,

            message: "Welcome email sent successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// OTP Email
// ==========================================

export const otpEmail = async (req, res) => {

    try {

        const { email, otp } = req.body;

        if (!email || !otp) {

            return res.status(400).json({

                success: false,

                message: "Email and OTP are required."

            });

        }

        await sendOTPEmail(

            email,

            otp

        );

        res.status(200).json({

            success: true,

            message: "OTP email sent successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Reset Password Email
// ==========================================

export const resetPasswordEmail = async (req, res) => {

    try {

        const {

            email,

            resetLink

        } = req.body;

        if (!email || !resetLink) {

            return res.status(400).json({

                success: false,

                message: "Email and reset link are required."

            });

        }

        await sendResetPasswordEmail(

            email,

            resetLink

        );

        res.status(200).json({

            success: true,

            message: "Password reset email sent successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Order Confirmation Email
// ==========================================

export const orderEmail = async (req, res) => {

    try {

        const {

            user,

            order

        } = req.body;

        if (!user || !order) {

            return res.status(400).json({

                success: false,

                message: "User and order are required."

            });

        }

        await sendOrderEmail(

            user,

            order

        );

        res.status(200).json({

            success: true,

            message: "Order confirmation email sent."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Promotional Email
// ==========================================

export const promotionEmail = async (req, res) => {

    try {

        const {

            email,

            title,

            message

        } = req.body;

        if (!email || !title || !message) {

            return res.status(400).json({

                success: false,

                message: "Email, title and message are required."

            });

        }

        await sendPromotionEmail(

            email,

            title,

            message

        );

        res.status(200).json({

            success: true,

            message: "Promotional email sent successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};