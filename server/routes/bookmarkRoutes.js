import express from "express";
import {
    addBookmark,
    removeBookmark,
    removeBookmarkById,
    getUserBookmarks,
    getBookmarkStatus,
    getArticleBookmarkCount,
    getUserBookmarkCount,
    checkMultipleBookmarks,
    clearAllBookmarks
} from "../controllers/bookmarkController.js";
import { protectRoute } from "../middleWare/auth.js";


const router = express.Router();

// All routes require authentication
router.use(protectRoute);

// Bookmark management
router.post("/", addBookmark); // Add bookmark
router.delete("/", removeBookmark); // Remove bookmark by articleId
router.delete("/:id", removeBookmarkById); // Remove bookmark by bookmark ID

// Get bookmarks
router.get("/user", getUserBookmarks); // Get user's bookmarks
router.get("/status/:articleId", getBookmarkStatus); // Check if article is bookmarked
router.get("/count/user", getUserBookmarkCount); // Get user's bookmark count
router.get("/count/article/:articleId", getArticleBookmarkCount); // Get article's bookmark count

// Batch operations
router.post("/check-multiple", checkMultipleBookmarks); // Check multiple articles bookmark status
router.delete("/clear/all", clearAllBookmarks); // Clear all bookmarks

export default router;