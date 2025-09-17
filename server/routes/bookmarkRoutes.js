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


const bookmarkRouter = express.Router();

// All routes require authentication
bookmarkRouter.use(protectRoute);

// Bookmark management
bookmarkRouter.post("/", addBookmark); // Add bookmark
bookmarkRouter.delete("/", removeBookmark); // Remove bookmark by articleId
bookmarkRouter.delete("/:id", removeBookmarkById); // Remove bookmark by bookmark ID

// Get bookmarks
bookmarkRouter.get("/user", getUserBookmarks); // Get user's bookmarks
bookmarkRouter.get("/status/:articleId", getBookmarkStatus); // Check if article is bookmarked
bookmarkRouter.get("/count/user", getUserBookmarkCount); // Get user's bookmark count
bookmarkRouter.get("/count/article/:articleId", getArticleBookmarkCount); // Get article's bookmark count

// Batch operations
bookmarkRouter.post("/check-multiple", checkMultipleBookmarks); // Check multiple articles bookmark status
bookmarkRouter.delete("/clear/all", clearAllBookmarks); // Clear all bookmarks

export default bookmarkRouter;