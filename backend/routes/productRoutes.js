import express from "express";
import {
    createProduct,
    getAllProducts, getProductsByCategory, getSingleProduct
} from "../controllers/productController.js";

import { upload } from "../middlewares/multer.js";

const router = express.Router();

// API routes
router.get("/category/:categoryId", getProductsByCategory);
router.get("/", getAllProducts);
router.post("/", upload.single("image"), createProduct);
router.get("/:id", getSingleProduct);

export default router;
