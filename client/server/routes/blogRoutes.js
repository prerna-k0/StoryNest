import express from "express";
import {
    addBlog,
    addComment,
    checkGrammar,
    deleteBlogById,
    generateContent,
    getAllBlogs,
    getBlogById,
    getBlogComments,
    getRelatedBlogs,
    subscribeNewsletter,
    summarizeBlog,
    toggleLike,
    togglePublish
} from "../controllers/blogController.js";
import upload from "../middleware/multer.js";
import auth from "../middleware/auth.js";

const blogRouter = express.Router();

blogRouter.post("/add", upload.single('image'), auth, addBlog);
blogRouter.get("/all", getAllBlogs);
blogRouter.get("/related/:blogId", getRelatedBlogs);
blogRouter.get("/:blogId", getBlogById);
blogRouter.post("/delete", auth, deleteBlogById);
blogRouter.post("/toggle-publish", auth, togglePublish);
blogRouter.post("/like", toggleLike);
blogRouter.post("/add-comment", addComment);
blogRouter.post("/comments", getBlogComments);
blogRouter.post("/generate", auth, generateContent);
blogRouter.post("/grammar-check", auth, checkGrammar);
blogRouter.post("/summarize", summarizeBlog);
blogRouter.post("/subscribe", subscribeNewsletter);

export default blogRouter;
