import Category from "../models/Category.js";

// ==========================================
// Create Category
// ==========================================

export const createCategory = async (data) => {

    const category = await Category.create(data);

    return category;

};

// ==========================================
// Get All Categories
// ==========================================

export const getAllCategories = async () => {

    return await Category.find().sort({ name: 1 });

};

// ==========================================
// Get Category By ID
// ==========================================

export const getCategoryById = async (id) => {

    return await Category.findById(id);

};

// ==========================================
// Update Category
// ==========================================

export const updateCategory = async (id, data) => {

    return await Category.findByIdAndUpdate(

        id,

        data,

        {

            new: true,

            runValidators: true

        }

    );

};

// ==========================================
// Delete Category
// ==========================================

export const deleteCategory = async (id) => {

    return await Category.findByIdAndDelete(id);

};

// ==========================================
// Toggle Category Status
// ==========================================

export const toggleCategoryStatus = async (id) => {

    const category = await Category.findById(id);

    if (!category) {

        throw new Error("Category not found.");

    }

    category.isActive = !category.isActive;

    await category.save();

    return category;

};