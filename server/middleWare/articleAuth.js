import Article from "../modals/Articles.js";

export const checkArticleOwner = async(req, res, next)=>{
     try {
        const article = await Article.findById(req.params.id);
        
        if (!article) {
            return res.json({ success: false, message: "Article not found" });
     } 
     if (article.writerId.toString() !== req.user._id.toString()) {
        return res.json({ success: false, message: "Not authorized to modify this article" });
    }
    
    next();
} catch (error) {
    res.json({ success: false, message: error.message });
}
};
   