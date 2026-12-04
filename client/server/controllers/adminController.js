import jwt from 'jsonwebtoken';
import Blog from '../models/Blog.js';
import Comment from '../models/Comment.js';
import User from '../models/User.js';

const getBlogFilter = (user) => {
    if (user?.role === 'admin') return {};
    return { author: user?.id };
};

export const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
            return res.json({ success: false, message: "Invalid Credentials" });
        }

        const adminUser = await User.findOne({ email: email.toLowerCase().trim() });
        const token = jwt.sign(
            { id: adminUser?._id || null, email, role: 'admin', name: 'Admin' },
            process.env.JWT_SECRET
        );
        res.json({ success: true, token });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const getAllBlogsAdmin = async (req, res) => {
    try {
        const filter = getBlogFilter(req.user);
        const blogs = await Blog.find(filter).sort({ createdAt: -1 });
        res.json({ success: true, blogs });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const getAllComments = async (req, res) => {
    try {
        let commentFilter = {};
        if (req.user?.role !== 'admin') {
            const userBlogIds = await Blog.find({ author: req.user?.id }).distinct('_id');
            commentFilter = { blog: { $in: userBlogIds } };
        }

        const comments = await Comment.find(commentFilter)
            .populate("blog")
            .populate("parentComment")
            .sort({ createdAt: -1 });
        res.json({ success: true, comments });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const getDashboard = async (req, res) => {
    try {
        const filter = getBlogFilter(req.user);
        const allFilteredBlogs = await Blog.find(filter).sort({ createdAt: -1 });
        const recentBlogs = allFilteredBlogs.slice(0, 5);
        const blogs = allFilteredBlogs.length;
        const drafts = allFilteredBlogs.filter((b) => !b.isPublished).length;
        const likes = allFilteredBlogs.reduce((sum, b) => sum + (b.likes?.length || 0), 0);

        let comments = 0;
        if (req.user?.role === 'admin') {
            comments = await Comment.countDocuments();
        } else {
            const userBlogIds = allFilteredBlogs.map((b) => b._id);
            comments = await Comment.countDocuments({ blog: { $in: userBlogIds } });
        }

        let bookmarks = 0;
        if (req.user?.id) {
            const currentUser = await User.findById(req.user.id);
            bookmarks = currentUser?.bookmarks?.length || 0;
        }

        const dashboardData = {
            blogs,
            comments,
            drafts,
            likes,
            bookmarks,
            recentBlogs,
        };

        res.json({ success: true, dashboardData });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const deleteCommentById = async (req, res) => {
    try {
        const { id } = req.body;
        const comment = await Comment.findById(id).populate("blog");
        if (!comment) {
            return res.json({ success: false, message: "Comment not found" });
        }

        if (req.user?.role !== 'admin' && comment.blog?.author?.toString() !== req.user?.id) {
            return res.json({ success: false, message: "Not authorized to delete this comment" });
        }

        // Also delete replies attached to this comment
        await Comment.deleteMany({ parentComment: id });
        await Comment.findByIdAndDelete(id);
        res.json({ success: true, message: "Comment deleted successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const approveCommentById = async (req, res) => {
    try {
        const { id } = req.body;
        const comment = await Comment.findById(id).populate("blog");
        if (!comment) {
            return res.json({ success: false, message: "Comment not found" });
        }

        if (req.user?.role !== 'admin' && comment.blog?.author?.toString() !== req.user?.id) {
            return res.json({ success: false, message: "Not authorized to approve this comment" });
        }

        await Comment.findByIdAndUpdate(id, { isApproved: true });
        res.json({ success: true, message: "Comment approved successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};
