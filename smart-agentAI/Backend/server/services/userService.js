import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ==========================================
// Register User
// ==========================================

export const registerUserService = async (userData) => {

    const {
        fullName,
        email,
        password,
        phone
    } = userData;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("Email already registered.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        fullName,
        email,
        password: hashedPassword,
        phone
    });

    return user;
};

// ==========================================
// Login User
// ==========================================

export const loginUserService = async (email, password) => {

    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Invalid email or password.");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid email or password.");
    }

    const token = jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );

    return {
        user,
        token
    };
};

// ==========================================
// Get Profile
// ==========================================

export const getProfileService = async (userId) => {

    const user = await User.findById(userId)
        .select("-password");

    if (!user) {
        throw new Error("User not found.");
    }

    return user;
};

// ==========================================
// Update Profile
// ==========================================

export const updateProfileService = async (
    userId,
    updateData
) => {

    const user = await User.findByIdAndUpdate(
        userId,
        updateData,
        {
            new: true,
            runValidators: true
        }
    ).select("-password");

    if (!user) {
        throw new Error("User not found.");
    }

    return user;
};

// ==========================================
// Change Password
// ==========================================

export const changePasswordService = async (
    userId,
    oldPassword,
    newPassword
) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found.");
    }

    const match = await bcrypt.compare(
        oldPassword,
        user.password
    );

    if (!match) {
        throw new Error("Old password is incorrect.");
    }

    user.password = await bcrypt.hash(newPassword, 10);

    await user.save();

    return true;
};

// ==========================================
// Delete Account
// ==========================================

export const deleteAccountService = async (
    userId
) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found.");
    }

    await User.findByIdAndDelete(userId);

    return true;
};