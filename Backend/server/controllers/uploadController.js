import {
    uploadProductImage,
    uploadProfileImage,
    uploadReviewImage,
    uploadBannerImage,
    deleteImage,
    replaceImage
} from "../services/uploadService.js";

// ==========================================
// Upload Product Image
// ==========================================

export const uploadProduct = async (req, res) => {

    console.log("====================================");
    console.log("📦 PRODUCT IMAGE UPLOAD");
    console.log("User:", req.user);
    console.log("File:", req.file);
    console.log("====================================");

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please select an image."

            });

        }

        const result = await uploadProductImage(req.file);

        if (!result.success) {

            return res.status(400).json(result);

        }

        return res.status(201).json({

            success: true,

            message: "Product image uploaded successfully.",

            image: result.image

        });

    }

    catch (error) {

        console.error("PRODUCT UPLOAD ERROR");
        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Upload Profile Image
// ==========================================

export const uploadProfile = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please select an image."

            });

        }

        const result = await uploadProfileImage(req.file);

        if (!result.success) {

            return res.status(400).json(result);

        }

        return res.status(201).json({

            success: true,

            message: "Profile image uploaded successfully.",

            image: result.image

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
// Upload Review Image
// ==========================================

export const uploadReview = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please select an image."

            });

        }

        const result = await uploadReviewImage(req.file);

        if (!result.success) {

            return res.status(400).json(result);

        }

        return res.status(201).json({

            success: true,

            message: "Review image uploaded successfully.",

            image: result.image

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
// Upload Banner Image
// ==========================================

export const uploadBanner = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please select an image."

            });

        }

        const result = await uploadBannerImage(req.file);

        if (!result.success) {

            return res.status(400).json(result);

        }

        return res.status(201).json({

            success: true,

            message: "Banner image uploaded successfully.",

            image: result.image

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
// Delete Image
// ==========================================

export const removeImage = async (req, res) => {

    try {

        const result = await deleteImage(req.params.publicId);

        if (!result.success) {

            return res.status(400).json(result);

        }

        return res.status(200).json({

            success: true,

            message: "Image deleted successfully.",

            result: result.result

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
// Replace Image
// ==========================================

export const updateImage = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please select an image."

            });

        }

        const result = await replaceImage(

            req.params.publicId,

            req.file

        );

        if (!result.success) {

            return res.status(400).json(result);

        }

        return res.status(200).json({

            success: true,

            message: "Image replaced successfully.",

            image: result.image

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