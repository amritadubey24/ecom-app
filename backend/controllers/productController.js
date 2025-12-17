import crypto from "crypto";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import slugify from "slugify";

// Render Add Product page
export const renderAddProduct = async (req, res, next) => {
    try {
        const categories = await Category.find();
        res.render("product/addProduct",
            {
                categories, error_msg: req.flash("error_msg"), success_msg: req.flash("success_msg")

            });
    } catch (err) {
        next(err);
    }
};

// Create Product
export const createProduct = async (req, res, next) => {
    try {
        const {
            name,
            category,
            brand,
            description,
            price,
            offerPrice,
            color,
            size,
            stock_status,
            sku: inputSku
        } = req.body;

        const image = req.file?.filename;

        // Required fields validation
        if (!name || !category || !price || !image) {
            req.flash("error_msg", "Please fill all required fields and upload an image.");
            return res.redirect("/admin/products/add");
        }

        // Generate unique slug
        const baseSlug = slugify(name, { lower: true });
        const productCode = "p" + crypto.randomBytes(3).toString("hex");
        const slug = `${baseSlug}-${productCode}`;

        // Generate or use provided SKU
        const sku = inputSku && inputSku.trim() !== ""
            ? inputSku.trim()
            : "SKU-" + crypto.randomBytes(3).toString("hex").toUpperCase();


        // Check for duplicate SKU
        if (sku) {
            const existingProduct = await Product.findOne({ sku, _id: { $ne: req.params.id } });
            if (existingProduct) {
                req.flash("error_msg", "SKU already exists. Please use a different SKU.");
                return res.redirect(`/admin/products/edit/${req.params.id}`);
            }
        }
        // const existingProduct = await Product.findOne({ sku });
        // if (existingProduct) {
        //     req.flash("error_msg", "SKU already exists. Please use a different SKU.");
        //     return res.redirect("/admin/products/add");
        // }

        // Create Product
        const newProduct = await Product.create({
            name,
            slug,
            productCode,
            category,
            brand,
            sku,
            description,
            price,
            offerPrice,
            image,
            variants: {
                colors: color?.split(",").map(c => c.trim()),
                sizes: size?.split(",").map(s => s.trim())
            },
            status: stock_status

        });

        req.flash("success_msg", "Product added successfully!");
        res.redirect("/admin/products");

    } catch (err) {
        console.error("Create Product Error:", err);
        next(err);
    }
};

// Get all products (API)
export const getAllProducts = async (req, res, next) => {
    try {
        const products = await Product.find()
            .populate("category", "name slug");

        res.status(200).json({
            success: true,
            products
        });
    } catch (err) {
        next(err);
    }
};


// Render Edit Product page
export const renderEditProduct = async (req, res, next) => {
    try {
        const categories = await Category.find();
        const product = await Product.findById(req.params.id).populate("category");
        if (!product) return res.redirect("/admin/products");

        res.render("product/editProduct", {
            product,
            categories,
            error_msg: req.flash("error_msg"),
            success_msg: req.flash("success_msg")
        });
    } catch (err) {
        next(err);
    }
};


export const updateProduct = async (req, res, next) => {
    try {
        const categories = await Category.find();
        const { name, category, brand, description, price, offerPrice, color, size, stock_status, sku } = req.body;

        // Check duplicate SKU (exclude current product)
        if (sku) {
            const existingProduct = await Product.findOne({ sku, _id: { $ne: req.params.id } });
            if (existingProduct) {
                req.flash("error_msg", "SKU already exists. Please use a different SKU.");
                return res.redirect(`/admin/products/edit/${req.params.id}`);
            }
        }

        const updatedData = {
            name,
            category,
            brand,
            description,
            price,
            offerPrice,
            sku,
            variants: {
                colors: color?.split(",").map(c => c.trim()) || [],
                sizes: size?.split(",").map(s => s.trim()) || []
            },
            status: stock_status
        };

        if (req.file?.filename) updatedData.image = req.file.filename;

        await Product.findByIdAndUpdate(req.params.id, updatedData);

        req.flash("success_msg", "Product updated successfully!");
        res.redirect("/admin/products");
    } catch (err) {
        console.error("Update Product Error:", err);
        next(err);
    }
};



export const getProductsByCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;

        // const products = await Product.find({ category: categoryId }).sort({
        //     createdAt: -1,
        // });

        const products = await Product.find({ category: categoryId })
            .populate("category", "name slug");


        res.status(200).json({
            success: true,
            products,
        });
    } catch (err) {
        console.error("GET PRODUCTS BY CATEGORY ERROR:", err);
        res.status(500).json({
            message: "Server error",
            error: err.message,
        });
    }
};

export const renderProductsByCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const products = await Product.find({ category: id }).populate("category");
        const category = await Category.findById(id);

        res.render("product/filterProduct", {
            products,
            category
        });
    } catch (err) {
        next(err);
    }
};
export const getSingleProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        console.log("Fetching Product ID:", productId);

        const product = await Product.findById(productId).populate("category");

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ success: true, product });
    } catch (err) {
        console.error("GET PRODUCT ERROR:", err);
        res.status(500).json({ message: err.message });
    }
};