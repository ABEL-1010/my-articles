import Bookmark from "../modals/Bookmark.js";
import Article from "../modals/Articles.js";
import User from "../modals/User.js";

// Add bookmark
export const addBookmark = async (req, res) => {
    try {
        const { articleId } = req.body;
        
        // Check if article exists
        const article = await Article.findById(articleId);
        if (!article) {
            return res.json({ success: false, message: "Article not found" });
        }

        // Check if bookmark already exists
        const existingBookmark = await Bookmark.findOne({
            userId: req.user._id,
            articleId
        });

        if (existingBookmark) {
            return res.json({ success: false, message: "Article already bookmarked" });
        }

        const bookmark = await Bookmark.create({
            userId: req.user._id,
            articleId
        });

        // Populate article details for response
        await bookmark.populate({
            path: 'articleId',
            populate: {
                path: 'writerId',
                select: 'fullName profilePicture'
            }
        });

        res.json({ 
            success: true, 
            bookmark, 
            message: "Article bookmarked successfully" 
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Remove bookmark
export const removeBookmark = async (req, res) => {
    try {
        const { articleId } = req.body;
        
        const bookmark = await Bookmark.findOneAndDelete({
            userId: req.user._id,
            articleId
        });

        if (!bookmark) {
            return res.json({ success: false, message: "Bookmark not found" });
        }

        res.json({ 
            success: true, 
            message: "Bookmark removed successfully" 
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Remove bookmark by ID
export const removeBookmarkById = async (req, res) => {
    try {
        const bookmark = await Bookmark.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!bookmark) {
            return res.json({ success: false, message: "Bookmark not found" });
        }

        res.json({ 
            success: true, 
            message: "Bookmark removed successfully" 
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get user's bookmarks
export const getUserBookmarks = async (req, res) => {
    try {
        const bookmarks = await Bookmark.find({ userId: req.user._id })
            .populate({
                path: 'articleId',
                populate: {
                    path: 'writerId',
                    select: 'fullName profilePicture'
                }
            })
            .sort({ createdAt: -1 });
        
        res.json({ success: true, bookmarks });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get bookmark status for an article
export const getBookmarkStatus = async (req, res) => {
    try {
        const { articleId } = req.params;
        
        const bookmark = await Bookmark.findOne({
            userId: req.user._id,
            articleId
        });

        res.json({ 
            success: true, 
            isBookmarked: !!bookmark,
            bookmarkId: bookmark?._id 
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get bookmark count for an article
export const getArticleBookmarkCount = async (req, res) => {
    try {
        const { articleId } = req.params;
        
        const count = await Bookmark.countDocuments({ articleId });
        
        res.json({ success: true, count });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get user's bookmark count
export const getUserBookmarkCount = async (req, res) => {
    try {
        const count = await Bookmark.countDocuments({ userId: req.user._id });
        
        res.json({ success: true, count });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Check if multiple articles are bookmarked
export const checkMultipleBookmarks = async (req, res) => {
    try {
        const { articleIds } = req.body;
        
        if (!Array.isArray(articleIds)) {
            return res.json({ success: false, message: "articleIds must be an array" });
        }

        const bookmarks = await Bookmark.find({
            userId: req.user._id,
            articleId: { $in: articleIds }
        });

        // Create a map of bookmarked article IDs
        const bookmarkedArticles = {};
        bookmarks.forEach(bookmark => {
            bookmarkedArticles[bookmark.articleId.toString()] = true;
        });

        // Prepare response with bookmark status for each article
        const result = articleIds.map(articleId => ({
            articleId,
            isBookmarked: !!bookmarkedArticles[articleId.toString()]
        }));

        res.json({ success: true, bookmarks: result });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Clear all bookmarks for user
export const clearAllBookmarks = async (req, res) => {
    try {
        await Bookmark.deleteMany({ userId: req.user._id });
        
        res.json({ 
            success: true, 
            message: "All bookmarks cleared successfully" 
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}