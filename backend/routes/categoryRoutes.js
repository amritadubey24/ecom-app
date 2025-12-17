import express from "express";
import {
    createCategory,
    updateCategory,
    getAllCategories,
    toggleCategoryStatus,
    getCategoryBySlug
} from "../controllers/categoryController.js";
import { upload } from "../middlewares/multer.js";

const router = express.Router();

/* ================= API ROUTES ================= */

// GET all categories (Frontend)
router.get("/all", async (req, res, next) => {
    try {
        const categories = await getAllCategories();
        res.json({ success: true, categories });
    } catch (err) {
        next(err);
    }
});

// Create category (API)
router.post("/", upload.single("image"), createCategory);

// Update category
router.put("/:id", upload.single("image"), updateCategory);

// Toggle status
router.patch("/toggle/:id", toggleCategoryStatus);
router.get("/slug/:slug", getCategoryBySlug);


export default router;
