import Category from "../models/Category.js";
import slugify from "slugify";

export const createCategory = async (req, res, next) => {
    try {
        const { name } = req.body;
        const image = req.file?.filename;

        if (!name || !image) {
            return res.send("Name and image required");
        }

        const slug = slugify(name, { lower: true });
        const existing = await Category.findOne({ slug });
        if (existing) return res.send("Category already exists");

        const newCategory = await Category.create({ name, slug, image });
        // res.redirect("/admin/categories"); // after creation, redirect to list
        res.redirect("/admin/categories?msg=Category added successfully");
    } catch (err) {
        next(err);
    }
};

// Update category by ID
export const updateCategory = async (req, res, next) => {
    try {
        const { name } = req.body;
        const image = req.file?.filename;
        const slug = slugify(name, { lower: true });

        const updatedCategory = await Category.findByIdAndUpdate(
            req.params.id,
            { name, slug, ...(image && { image }) },
            { new: true }
        );

        if (!updatedCategory) {
            return res.redirect("/admin/categories?msg=Category not found");
        }

        // Redirect to list page with success message
        res.redirect("/admin/categories?msg=Category updated successfully");
    } catch (err) {
        next(err);
    }
};

export const getAllCategories = async () => {
    return await Category.find().sort({ createdAt: -1 });
};
export const renderAddCategory = (req, res) => {
    res.render("category/addCategory");
};

export const renderEditCategory = async (req, res, next) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) return res.redirect("/admin/categories");
        res.render("category/editCategory", { category });
    } catch (err) {
        next(err);
    }
};


export const deleteCategory = async (req, res, next) => {
    try {
        const { id } = req.params;

        const category = await Category.findByIdAndDelete(id);

        if (!category) {
            return res.status(404).send("Category not found");
        }

        // Success message ke saath redirect
        res.redirect("/admin/categories?msg=Category deleted successfully");
    } catch (err) {
        next(err);
    }
};


// controllers/categoryController.js
export const toggleCategoryStatus = async (req, res, next) => {
    try {
        const { id } = req.params;

        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        category.isActive = !category.isActive; // toggle status
        await category.save();

        res.json({
            message: `Category ${category.isActive ? "shown" : "hidden"} successfully`,
            isActive: category.isActive,
        });
    } catch (err) {
        next(err);
    }
};

export const getCategoryBySlug = async (req, res, next) => {
    try {
        const { slug } = req.params;
        const category = await Category.findOne({ slug });
        if (!category)
            return res.status(404).json({ message: "Category not found" });

        res.status(200).json({ success: true, category });
    } catch (err) {
        next(err);
    }
};
