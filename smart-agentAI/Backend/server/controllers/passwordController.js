import {

    forgotPasswordService,

    verifyResetTokenService,

    resetPasswordService

} from "../services/passwordService.js";

// ==========================================
// Forgot Password
// POST /api/password/forgot
// ==========================================

export const forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        if (!email) {

            return res.status(400).json({

                success: false,

                message: "Email is required."

            });

        }

        await forgotPasswordService(email);

        return res.status(200).json({

            success: true,

            message: "Password reset email sent successfully."

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Verify Reset Token
// GET /api/password/verify/:token
// ==========================================

export const verifyResetToken = async (req, res) => {

    try {

        await verifyResetTokenService(

            req.params.token

        );

        return res.status(200).json({

            success: true,

            message: "Token is valid."

        });

    }

    catch (error) {

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Reset Password
// POST /api/password/reset/:token
// ==========================================

export const resetPassword = async (req, res) => {

    try {

        const { password } = req.body;

        if (!password) {

            return res.status(400).json({

                success: false,

                message: "Password is required."

            });

        }

        await resetPasswordService(

            req.params.token,

            password

        );

        return res.status(200).json({

            success: true,

            message: "Password reset successfully."

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};