import mongoose from "mongoose";

const BookmarkSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    articleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Article",
        required: true
    }
}, { 
    timestamps: true 
});

// Compound index to prevent duplicate bookmarks
BookmarkSchema.index({ userId: 1, articleId: 1 }, { unique: true });

const Bookmark = mongoose.model("Bookmark", BookmarkSchema);

export default Bookmark;