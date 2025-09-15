import mongoose from "mongoose";

const ArticleSchema = new mongoose.Schema({
    writerId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    },
    title: {
        type: String,
        required: true,
        trim: true,
        maxLength: 200
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    content: {
        type: String,
        required: true
    },
    excerpt: {
        type: String,
        maxLength: 300
    },
    coverImage: {
        type: String, // URL to image
        default: ""
    },
    tags: [{
        type: String,
        trim: true
    }],
    category: {
        type: String,
        required: true,
        default: "General"
    },
    status: {
        type: String,
        enum: ["draft", "published", "archived"],
        default: "draft"
    },
    readTime: {
        type: Number, // in minutes
        default: 0
    },
    views: {
        type: Number,
        default: 0
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment"
    }],
    featured: {
        type: Boolean,
        default: false
    }
}, { 
    timestamps: true 
});

// Add index for better performance
ArticleSchema.index({ title: 'text', content: 'text' });
ArticleSchema.index({ writerId: 1, status: 1 });

const Article = mongoose.model("Articles", ArticleSchema);
export default Article;