import {
    registerUserService,
    loginUserService,
    getProfileService,
    updateProfileService,
    changePasswordService,
    deleteAccountService
} from "../services/userService.js";

import { sendWelcomeEmail } from "../services/emailService.js";

// ==========================================
// Register User
// ==========================================

export const registerUser = async (req, res) => {

    try {

        const user = await registerUserService(req.body);

        // Send Welcome Email Automatically
        try {

            await sendWelcomeEmail(user);

            console.log("✅ Welcome email sent to:", user.email);

        } catch (emailError) {

            console.log("❌ Welcome Email Error:", emailError.message);

        }

        return res.status(201).json({

            success: true,

            message: "User registered successfully.",

            user

        });

    } catch (error) {

        console.log(error);

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Login User
// ==========================================

export const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const result = await loginUserService(

            email,

            password

        );

        return res.status(200).json({

            success: true,

            message: "Login successful.",

            token: result.token,

            user: result.user

        });

    } catch (error) {

        return res.status(401).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Profile
// ==========================================

export const getProfile = async (req, res) => {

    try {

        const user = await getProfileService(

            req.user.id

        );

        return res.status(200).json({

            success: true,

            user

        });

    } catch (error) {

        return res.status(404).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Update Profile
// ==========================================

export const updateProfile = async (req, res) => {

    try {

        const user = await updateProfileService(

            req.user.id,

            req.body

        );

        return res.status(200).json({

            success: true,

            message: "Profile updated successfully.",

            user

        });

    } catch (error) {

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Change Password
// ==========================================

export const changePassword = async (req, res) => {

    try {

        const {

            oldPassword,

            newPassword

        } = req.body;

        await changePasswordService(

            req.user.id,

            oldPassword,

            newPassword

        );

        return res.status(200).json({

            success: true,

            message: "Password changed successfully."

        });

    } catch (error) {

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Delete Account
// ==========================================

export const deleteAccount = async (req, res) => {

    try {

        await deleteAccountService(

            req.user.id

        );

        return res.status(200).json({

            success: true,

            message: "Account deleted successfully."

        });

    } catch (error) {

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};