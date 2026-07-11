import {

    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
    toggleCategoryStatus

} from "../services/categoryService.js";

// ==========================================
// Create Category
// ==========================================

export const create = async (req, res) => {

    try {

        const category = await createCategory(req.body);

        res.status(201).json({

            success: true,

            message: "Category created successfully.",

            category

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
// Get All Categories
// ==========================================

export const getAll = async (req, res) => {

    try {

        const categories = await getAllCategories();

        res.status(200).json({

            success: true,

            total: categories.length,

            categories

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
// Get Category By ID
// ==========================================

export const getOne = async (req, res) => {

    try {

        const category = await getCategoryById(req.params.id);

        if (!category) {

            return res.status(404).json({

                success: false,

                message: "Category not found."

            });

        }

        res.status(200).json({

            success: true,

            category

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
// Update Category
// ==========================================

export const update = async (req, res) => {

    try {

        const category = await updateCategory(

            req.params.id,

            req.body

        );

        if (!category) {

            return res.status(404).json({

                success: false,

                message: "Category not found."

            });

        }

        res.status(200).json({

            success: true,

            message: "Category updated successfully.",

            category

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
// Delete Category
// ==========================================

export const remove = async (req, res) => {

    try {

        const category = await deleteCategory(req.params.id);

        if (!category) {

            return res.status(404).json({

                success: false,

                message: "Category not found."

            });

        }

        res.status(200).json({

            success: true,

            message: "Category deleted successfully."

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
// Toggle Category Status
// ==========================================

export const toggleStatus = async (req, res) => {

    try {

        const category = await toggleCategoryStatus(req.params.id);

        res.status(200).json({

            success: true,

            message: "Category status updated.",

            category

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};