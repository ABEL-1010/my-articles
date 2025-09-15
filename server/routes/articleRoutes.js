import express from "express";
import { createArticle, deleteArticle, getArticle, getArticles, getPopularWriters, getUserArticles, incrementArticleViews, updateArticle } from "../controllers/ArticleController.js";
import { protectRoute } from "../middleWare/auth.js";
import { checkArticleOwner } from "../middleWare/articleAuth.js";

const articleRouter = express.Router();
articleRouter.get("/", getArticles);  //articles
articleRouter.get("/popular-writers", getPopularWriters);
articleRouter.get("/:id", getArticle); // Get single article by ID

// Protected routes (authentication required)
articleRouter.post("/create", protectRoute, createArticle); // Create new article
articleRouter.get("/user/:userId", protectRoute, getUserArticles); // Get articles by specific user
articleRouter.put("/update/:id", protectRoute,checkArticleOwner, updateArticle); // Update article
articleRouter.delete("/delete/:id", protectRoute, checkArticleOwner, deleteArticle); // Delete article
articleRouter.patch("/views/:id", incrementArticleViews);

export default articleRouter;