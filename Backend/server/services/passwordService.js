import crypto from "crypto";
import bcrypt from "bcrypt";

import User from "../models/User.js";
import { generateResetToken } from "../utils/passwordToken.js";
import { sendResetPasswordEmail } from "./emailService.js";

// ==========================================
// Forgot Password
// ==========================================

export const forgotPasswordService = async (email) => {

    const user = await User.findOne({ email });

    if (!user) {

        throw new Error("User not found.");

    }

    const { resetToken, hashedToken } = generateResetToken();

    user.resetPasswordToken = hashedToken;

    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

    await user.save();

    const resetUrl =
        `http://localhost:5173/reset-password/${resetToken}`;

    await sendResetPasswordEmail(

        user.fullName,

        user.email,

        resetUrl

    );

    return true;

};

// ==========================================
// Verify Reset Token
// ==========================================

export const verifyResetTokenService = async (token) => {

    const hashedToken = crypto

        .createHash("sha256")

        .update(token)

        .digest("hex");

    const user = await User.findOne({

        resetPasswordToken: hashedToken,

        resetPasswordExpire: {

            $gt: Date.now()

        }

    });

    if (!user) {

        throw new Error("Invalid or expired reset token.");

    }

    return user;

};

// ==========================================
// Reset Password
// ==========================================

export const resetPasswordService = async (

    token,

    password

) => {

    const hashedToken = crypto

        .createHash("sha256")

        .update(token)

        .digest("hex");

    const user = await User.findOne({

        resetPasswordToken: hashedToken,

        resetPasswordExpire: {

            $gt: Date.now()

        }

    });

    if (!user) {

        throw new Error("Invalid or expired reset token.");

    }

    user.password = await bcrypt.hash(password, 10);

    user.resetPasswordToken = "";

    user.resetPasswordExpire = undefined;

    await user.save();

    return true;

};