import express from "express";
import {
    renderAddCategory,
    renderEditCategory,
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    toggleCategoryStatus
} from "../controllers/categoryController.js";

import {
    renderAddProduct,
    renderEditProduct,
    createProduct,
    updateProduct, renderProductsByCategory
} from "../controllers/productController.js";

import { upload } from "../middlewares/multer.js";
import Product from "../models/Product.js";

const router = express.Router();

/* ============ ADMIN CATEGORIES ============ */

router.get("/categories", async (req, res, next) => {
    try {
        const categories = await getAllCategories();
        res.render("category/listCategory", { categories });
    } catch (err) {
        next(err);
    }
});

router.get("/categories/add", renderAddCategory);
router.post("/categories", upload.single("image"), createCategory);
router.get("/categories/edit/:id", renderEditCategory);
router.post("/categories/edit/:id", upload.single("image"), updateCategory);
router.get("/categories/delete/:id", deleteCategory);
router.patch("/categories/toggle/:id", toggleCategoryStatus);

/* ============ ADMIN PRODUCTS ============ */

router.get("/products", async (req, res, next) => {
    try {
        const products = await Product.find().populate("category", "name slug");
        res.render("product/listProduct", { products });
    } catch (err) {
        next(err);
    }
});

router.get("/products/add", renderAddProduct);
router.post("/products/create", upload.single("image"), createProduct);
router.get("/products/edit/:id", renderEditProduct);
router.post("/products/edit/:id", upload.single("image"), updateProduct);
// routes/adminRoutes.js
router.get('/products/category/:id', renderProductsByCategory);


export default router;
