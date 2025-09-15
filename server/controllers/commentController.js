import Comment from "../modals/Comment.js";
import Article from "../modals/Articles.js";

// Create a new comment
export const createComment = async (req, res) => {
    try {
        const { articleId, content, parentCommentId } = req.body;
        
        // Check if article exists
        const article = await Article.findById(articleId);
        if (!article) {
            return res.json({ success: false, message: "Article not found" });
        }

        const comment = await Comment.create({
            articleId,
            userId: req.user._id,
            content,
            parentCommentId: parentCommentId || null
        });

        // Populate user details for response
        await comment.populate('userId', 'fullName profilePicture');
        
        res.json({ success: true, comment, message: "Comment created successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get comments for a specific article
export const getArticleComments = async (req, res) => {
    try {
        const { articleId } = req.params;
        
        const comments = await Comment.find({ articleId })
            .populate('userId', 'fullName profilePicture')
            .populate('parentCommentId')
            .sort({ createdAt: 1 }); // Oldest first for chronological order
        
        res.json({ success: true, comments });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get single comment
export const getComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id)
            .populate('userId', 'fullName profilePicture')
            .populate('parentCommentId');
        
        if (!comment) {
            return res.json({ success: false, message: "Comment not found" });
        }
        
        res.json({ success: true, comment });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Update a comment
export const updateComment = async (req, res) => {
    try {
        const { content } = req.body;
        
        const comment = await Comment.findByIdAndUpdate(
            req.params.id,
            { 
                content,
                isEdited: true 
            },
            { new: true, runValidators: true }
        ).populate('userId', 'fullName profilePicture');
        
        if (!comment) {
            return res.json({ success: false, message: "Comment not found" });
        }
        
        res.json({ success: true, comment, message: "Comment updated successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Delete a comment
export const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findByIdAndDelete(req.params.id);
        
        if (!comment) {
            return res.json({ success: false, message: "Comment not found" });
        }
        
        res.json({ success: true, message: "Comment deleted successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Like/Unlike a comment
export const toggleCommentLike = async (req, res) => {
    try {
        const commentId = req.params.id;
        const userId = req.user._id;
        
        const comment = await Comment.findById(commentId);
        
        if (!comment) {
            return res.json({ success: false, message: "Comment not found" });
        }
        
        const isLiked = comment.likes.includes(userId);
        
        if (isLiked) {
            // Unlike the comment
            comment.likes = comment.likes.filter(like => like.toString() !== userId.toString());
        } else {
            // Like the comment
            comment.likes.push(userId);
        }
        
        await comment.save();
        
        res.json({ 
            success: true, 
            isLiked: !isLiked, 
            likesCount: comment.likes.length,
            message: isLiked ? "Comment unliked" : "Comment liked"
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get comment replies (nested comments)
export const getCommentReplies = async (req, res) => {
    try {
        const { commentId } = req.params;
        
        const replies = await Comment.find({ parentCommentId: commentId })
            .populate('userId', 'fullName profilePicture')
            .sort({ createdAt: 1 });
        
        res.json({ success: true, replies });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get comment count for an article
export const getCommentCount = async (req, res) => {
    try {
        const { articleId } = req.params;
        
        const count = await Comment.countDocuments({ articleId });
        
        res.json({ success: true, count });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}