import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";
import Subscriber from "../models/Subscriber.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const stripHtml = (html = "") => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const callGemini = async (promptText) => {
    if (!process.env.GEMINI_API_KEY) return null;
    try {
        const apiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: promptText }] }]
                })
            }
        );
        const data = await apiRes.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch {
        return null;
    }
};

export const addBlog = async (req, res) => {
    try {
        const { title, subTitle, description, category, isPublished } = JSON.parse(req.body.blog);
        const imageFile = req.file;

        if (!title || !description || !category || !imageFile) {
            return res.json({ success: false, message: "Missing required fields" });
        }

        const image = `/uploads/${imageFile.filename}`;

        await Blog.create({
            title,
            subTitle,
            description,
            category,
            image,
            isPublished: Boolean(isPublished),
            author: req.user?.id || null,
            authorName: req.user?.name || 'StoryNest',
        });

        res.json({ success: true, message: "Blog added successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ isPublished: true }).sort({ createdAt: -1 });
        res.json({ success: true, blogs });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const getBlogById = async (req, res) => {
    try {
        const { blogId } = req.params;
        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.json({ success: false, message: "Blog not found" });
        }

        res.json({ success: true, blog });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const getRelatedBlogs = async (req, res) => {
    try {
        const { blogId } = req.params;
        const currentBlog = await Blog.findById(blogId);

        if (!currentBlog) {
            return res.json({ success: true, blogs: [] });
        }

        // Prioritize same category first, then fill with latest published blogs
        const sameCategory = await Blog.find({
            _id: { $ne: blogId },
            category: currentBlog.category,
            isPublished: true,
        })
            .sort({ createdAt: -1 })
            .limit(3);

        if (sameCategory.length >= 3) {
            return res.json({ success: true, blogs: sameCategory });
        }

        const existingIds = [blogId, ...sameCategory.map((b) => b._id)];
        const fallbackBlogs = await Blog.find({
            _id: { $nin: existingIds },
            isPublished: true,
        })
            .sort({ createdAt: -1 })
            .limit(3 - sameCategory.length);

        res.json({ success: true, blogs: [...sameCategory, ...fallbackBlogs] });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const deleteBlogById = async (req, res) => {
    try {
        const { id } = req.body;
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.json({ success: false, message: "Blog not found" });
        }

        if (req.user?.role !== 'admin' && blog.author?.toString() !== req.user?.id) {
            return res.json({ success: false, message: "Not authorized to delete this blog" });
        }

        await Blog.findByIdAndDelete(id);

        if (blog.image && blog.image.startsWith('/uploads/')) {
            const filePath = path.join(__dirname, "..", blog.image);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        await Comment.deleteMany({ blog: id });

        res.json({ success: true, message: "Blog deleted successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const togglePublish = async (req, res) => {
    try {
        const { id } = req.body;
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.json({ success: false, message: "Blog not found" });
        }

        if (req.user?.role !== 'admin' && blog.author?.toString() !== req.user?.id) {
            return res.json({ success: false, message: "Not authorized to update this blog" });
        }

        blog.isPublished = !blog.isPublished;
        await blog.save();

        res.json({ success: true, message: "Blog status updated" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const toggleLike = async (req, res) => {
    try {
        const { blogId, visitorId } = req.body;
        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.json({ success: false, message: "Blog not found" });
        }

        // Identify user by JWT if logged in, otherwise by guest visitorId
        let likerKey = visitorId;
        const authHeader = req.headers.authorization;
        if (authHeader) {
            try {
                const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                likerKey = decoded.email || decoded.id || visitorId;
            } catch {
                // Keep visitorId fallback
            }
        }

        if (!likerKey) {
            return res.json({ success: false, message: "Could not identify reader" });
        }

        const alreadyLiked = blog.likes.includes(likerKey);
        if (alreadyLiked) {
            blog.likes = blog.likes.filter((item) => item !== likerKey);
        } else {
            blog.likes.push(likerKey);
        }

        await blog.save();

        res.json({
            success: true,
            liked: !alreadyLiked,
            likesCount: blog.likes.length,
            likes: blog.likes,
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const addComment = async (req, res) => {
    try {
        const { blog, name, content, parentComment } = req.body;

        if (!blog || !name || !content) {
            return res.json({ success: false, message: "All fields are required" });
        }

        await Comment.create({
            blog,
            name,
            content,
            parentComment: parentComment || null,
        });

        res.json({ success: true, message: "Comment added for review" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const getBlogComments = async (req, res) => {
    try {
        const { blogId } = req.body;
        const comments = await Comment.find({ blog: blogId, isApproved: true }).sort({ createdAt: 1 });
        res.json({ success: true, comments });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const generateContent = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || !prompt.trim()) {
            return res.json({ success: false, message: "Please enter a blog title first" });
        }

        const aiGenerated = await callGemini(
            `Write an engaging, warm blog post about "${prompt}" in clean HTML (using <h2>, <h3>, <p>, <ul>, <li> tags only, no markdown fences). Keep it authentic and well-structured.`
        );

        if (aiGenerated) {
            return res.json({ success: true, content: aiGenerated });
        }

        const cleanTopic = prompt.trim();
        const fallbackHtml = `
            <h2>${cleanTopic}</h2>
            <p>Exploring <strong>${cleanTopic.toLowerCase()}</strong> starts with slowing down and focusing on practical steps that actually stick in everyday life.</p>
            <h3>1. start small and stay consistent</h3>
            <p>Instead of changing everything at once, pick one clear habit or insight you can apply today. Small steady wins build lasting momentum.</p>
            <h3>2. key takeaways to remember</h3>
            <ul>
                <li>Focus on clarity and simplicity before adding complexity.</li>
                <li>Keep notes of what works best for your own routine.</li>
                <li>Reflect weekly and adjust gently without pressure.</li>
            </ul>
            <h3>3. final thoughts</h3>
            <p>Progress is rarely linear, so give yourself room to experiment, learn, and keep moving forward at your own pace.</p>
        `.trim();

        res.json({ success: true, content: fallbackHtml });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const checkGrammar = async (req, res) => {
    try {
        const { html } = req.body;
        const plain = stripHtml(html);

        if (!plain) {
            return res.json({ success: false, message: "Please write some blog content first" });
        }

        const aiResponse = await callGemini(
            `Proofread and improve the grammar, spelling, and punctuation of this HTML blog content while preserving its HTML tags. Return valid JSON ONLY with keys "correctedHtml" (string) and "suggestions" (array of short strings explaining fixes): ${html}`
        );

        if (aiResponse) {
            try {
                const cleaned = aiResponse.replace(/```json|```/g, "").trim();
                const parsed = JSON.parse(cleaned);
                if (parsed.correctedHtml) {
                    return res.json({
                        success: true,
                        correctedHtml: parsed.correctedHtml,
                        suggestions: parsed.suggestions || ["Grammar polished with AI."],
                    });
                }
            } catch {
                // Fall back to rule-based checker below
            }
        }

        // Clean rule-based grammar & readability check (no external dependencies)
        const suggestions = [];
        let updatedHtml = html;

        const replacements = [
            { regex: /\bi\b/g, replace: "I", note: 'Capitalized standalone "i" to "I".' },
            { regex: /\bim\b/gi, replace: "I'm", note: 'Updated "im" to "I\'m".' },
            { regex: /\bdont\b/gi, replace: "don't", note: 'Added apostrophe in "don\'t".' },
            { regex: /\bcant\b/gi, replace: "can't", note: 'Added apostrophe in "can\'t".' },
            { regex: /\bwont\b/gi, replace: "won't", note: 'Added apostrophe in "won\'t".' },
            { regex: /\bive\b/gi, replace: "I've", note: 'Updated "ive" to "I\'ve".' },
            { regex: /\bteh\b/gi, replace: "the", note: 'Fixed typo "teh" to "the".' },
            { regex: /\brecieve\b/gi, replace: "receive", note: 'Fixed spelling "recieve" to "receive".' },
            { regex: /\s{2,}(?![^<]*>)/g, replace: " ", note: "Removed extra consecutive spaces." },
        ];

        // Apply replacements only on text outside HTML tags
        updatedHtml = updatedHtml.replace(/(>|^)([^<]+)/g, (match, prefix, text) => {
            let nextText = text;
            for (const rule of replacements) {
                if (rule.regex.test(nextText)) {
                    nextText = nextText.replace(rule.regex, rule.replace);
                    if (!suggestions.includes(rule.note)) suggestions.push(rule.note);
                }
            }
            // Capitalize first letter after sentence endings (. ! ?)
            const capFixed = nextText.replace(/([.!?]\s+)([a-z])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);
            if (capFixed !== nextText && !suggestions.includes("Capitalized letter(s) starting a new sentence.")) {
                suggestions.push("Capitalized letter(s) starting a new sentence.");
            }
            return `${prefix}${capFixed}`;
        });

        const words = plain.split(/\s+/).filter(Boolean).length;
        const readMins = Math.max(1, Math.ceil(words / 200));

        if (suggestions.length === 0) {
            suggestions.push("No obvious grammar or spelling mistakes found.");
        }
        suggestions.push(`Readability check: ${words} words (~${readMins} min read).`);

        res.json({
            success: true,
            correctedHtml: updatedHtml,
            suggestions,
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const summarizeBlog = async (req, res) => {
    try {
        const { blogId } = req.body;
        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.json({ success: false, message: "Blog not found" });
        }

        if (blog.summary) {
            return res.json({ success: true, summary: blog.summary });
        }

        const plain = stripHtml(blog.description);
        const aiSummary = await callGemini(
            `Summarize this blog post in 2-3 clear, concise sentences for a reader preview:\n\nTitle: ${blog.title}\nContent: ${plain}`
        );

        let summary = aiSummary;
        if (!summary) {
            const sentences = plain
                .split(/(?<=[.!?])\s+/)
                .map((s) => s.trim())
                .filter((s) => s.length > 25);

            const wordCount = plain.split(/\s+/).filter(Boolean).length;
            const readTime = Math.max(1, Math.ceil(wordCount / 200));
            const preview = sentences.slice(0, 2).join(" ") || blog.subTitle || blog.title;
            summary = `${preview} (${readTime} min read · Category: ${blog.category})`;
        }

        blog.summary = summary;
        await blog.save();

        res.json({ success: true, summary });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const subscribeNewsletter = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email || !email.includes("@")) {
            return res.json({ success: false, message: "Please enter a valid email address" });
        }

        const existing = await Subscriber.findOne({ email: email.toLowerCase().trim() });
        if (existing) {
            return res.json({ success: true, message: "You're already on the list!" });
        }

        await Subscriber.create({ email });
        res.json({ success: true, message: "Subscribed! Welcome to StoryNest." });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};
