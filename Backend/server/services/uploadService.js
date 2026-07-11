import cloudinary from "../config/cloudinary.js";
import fs from "fs-extra";

// ==========================================
// Upload Image to Cloudinary
// ==========================================

export const uploadImage = async (file) => {

    try {

        if (!file) {

            throw new Error("No image uploaded.");

        }

        const result = await cloudinary.uploader.upload(

            file.path,

            {

                folder: "SmartBuyAI"

            }

        );

        // Delete local file
        await fs.remove(file.path);

        return {

            success: true,

            image: {

                public_id: result.public_id,

                url: result.secure_url,

                width: result.width,

                height: result.height,

                format: result.format,

                bytes: result.bytes

            }

        };

    }

    catch (error) {

        // Delete local file if upload failed
        if (file?.path) {

            await fs.remove(file.path).catch(() => {});

        }

        return {

            success: false,

            message: error.message

        };

    }

};

// ==========================================
// Upload Product Image
// ==========================================

export const uploadProductImage = async (file) => {

    return await uploadImage(file);

};

// ==========================================
// Upload Profile Image
// ==========================================

export const uploadProfileImage = async (file) => {

    return await uploadImage(file);

};

// ==========================================
// Upload Review Image
// ==========================================

export const uploadReviewImage = async (file) => {

    return await uploadImage(file);

};

// ==========================================
// Upload Banner Image
// ==========================================

export const uploadBannerImage = async (file) => {

    return await uploadImage(file);

};

// ==========================================
// Delete Image
// ==========================================

export const deleteImage = async (publicId) => {

    try {

        const result = await cloudinary.uploader.destroy(publicId);

        return {

            success: true,

            result

        };

    }

    catch (error) {

        return {

            success: false,

            message: error.message

        };

    }

};

// ==========================================
// Replace Image
// ==========================================

export const replaceImage = async (oldPublicId, file) => {

    try {

        await cloudinary.uploader.destroy(oldPublicId);

        return await uploadImage(file);

    }

    catch (error) {

        return {

            success: false,

            message: error.message

        };

    }

};