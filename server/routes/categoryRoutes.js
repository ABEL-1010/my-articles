import express from "express"
import { createCategory, deleteCategory, getCategories, getCategoriesWithCount, getCategory, getPopularCategories, toggleCategoryStatus, updateCategory } from "../controllers/categoryController.js";
import { protectRoute } from "../middleWare/auth.js";

const router = express.Router();

router.get("/", getCategories); // Get all categories
router.get("/popular", getPopularCategories); // Get popular categories
router.get("/with-count", getCategoriesWithCount); // Get categories with article count
router.get("/:id", getCategory); // Get single category by ID or slug

// Protected routes (admin only typically)
router.post("/", protectRoute, createCategory); // Create category
router.put("/:id", protectRoute, updateCategory); // Update category
router.delete("/:id", protectRoute, deleteCategory); // Delete category
router.patch("/:id/toggle-status", protectRoute, toggleCategoryStatus); 

export default router;