import express from "express"
import { createCategory, deleteCategory, getCategories, getCategoriesWithCount, getCategory, getPopularCategories, toggleCategoryStatus, updateCategory } from "../controllers/categoryController.js";
import { protectRoute } from "../middleWare/auth.js";

const categoryRouter = express.Router();

categoryRouter.get("/", getCategories); // Get all categories
categoryRouter.get("/popular", getPopularCategories); // Get popular categories
categoryRouter.get("/with-count", getCategoriesWithCount); // Get categories with article count
categoryRouter.get("/:id", getCategory); // Get single category by ID or slug

// Protected routes (admin only typically)
categoryRouter.post("/", protectRoute, createCategory); // Create category
categoryRouter.put("/:id", protectRoute, updateCategory); // Update category
categoryRouter.delete("/:id", protectRoute, deleteCategory); // Delete category
categoryRouter.patch("/:id/toggle-status", protectRoute, toggleCategoryStatus); 

export default categoryRouter;