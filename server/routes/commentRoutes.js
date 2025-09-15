import express from "express";
import { createComment, deleteComment, getArticleComments, getComment, getCommentCount, getCommentReplies, toggleCommentLike, updateComment } from "../controllers/commentController.js";
import { protectRoute } from "../middleWare/auth.js";

const commentRoute = express.Router();

commentRoute.get("/article/:articleId", getArticleComments);
commentRoute.get("/count/:articleId", getCommentCount);
commentRoute.get("/replies/:commentId", getCommentReplies);
commentRoute.get("/:id", getComment);

//protected routes
commentRoute.post("/", protectRoute, createComment);
commentRoute.put("/:id", protectRoute, updateComment);
commentRoute.delete("/:id", protectRoute, deleteComment);
commentRoute.patch("/:id/like", protectRoute, toggleCommentLike);

export default commentRoute;