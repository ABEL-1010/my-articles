import Article from "../modals/Articles.js";
import User from "../modals/User.js"; // You need to import User modal

// Get all articles
export const getArticles = async (req, res) => {
    try {
        const articles = await Article.find()
            .populate('writerId', 'fullName profilePicture')
            .sort({ createdAt: -1 });
        
        res.json({ success: true, articles });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Create article
export const createArticle = async (req, res) => {
    try {
        const { title, content, category, tags } = req.body;
        const article = await Article.create({
            writerId: req.user._id,
            title,
            content,
            category,
            tags
        });
        
        await newArticle.save();

        // ✅ Debug log to see in backend console
        console.log(" New Article Saved:", newArticle);
        
        res.json({ success: true, article });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get single article
export const getArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id) // Fixed variable name
            .populate('writerId', 'fullName profilePicture bio');
        
        res.json({ success: true, article });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get articles by a specific user
export const getUserArticles = async (req, res) => {
    try {
        const articles = await Article.find({ writerId: req.params.userId }) // Fixed variable name
            .populate('writerId', 'fullName profilePicture')
            .sort({ createdAt: -1 });
        
        res.json({ success: true, articles });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get popular writers (users with most articles)
export const getPopularWriters = async (req, res) => {
    try {
        const popularWriters = await User.find()
            .sort({ articlesWritten: -1 })
            .limit(10)
            .select("fullName profilePicture articlesWritten");
        
        res.json({ success: true, writers: popularWriters });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Update article
export const updateArticle = async (req, res) => {
    try {
        const { title, content, category, tags, status } = req.body;
        const article = await Article.findByIdAndUpdate(
            req.params.id,
            { title, content, category, tags, status },
            { new: true, runValidators: true }
        );
        
        res.json({ success: true, article });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Delete article
export const deleteArticle = async (req, res) => {
    try {
        await Article.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Article deleted successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Increment article views
export const incrementArticleViews = async (req, res) => {
    try {
        const article = await Article.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { new: true }
        );
        res.json({ success: true, views: article.views });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}