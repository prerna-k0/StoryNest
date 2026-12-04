import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const getOrCreateAdminUser = async (adminEmail, adminPassword) => {
    let adminUser = await User.findOne({ email: adminEmail });
    if (!adminUser) {
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        adminUser = await User.create({
            name: 'Admin',
            email: adminEmail,
            password: hashedPassword,
            role: 'admin',
        });
    } else if (adminUser.role !== 'admin') {
        adminUser.role = 'admin';
        await adminUser.save();
    }
    return adminUser;
};

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.json({ success: false, message: "All fields are required" });
        }

        const cleanEmail = email.toLowerCase().trim();

        if (cleanEmail === (process.env.ADMIN_EMAIL || '').toLowerCase()) {
            return res.json({ success: false, message: "Email is already registered" });
        }

        if (password.length < 6) {
            return res.json({ success: false, message: "Password must be at least 6 characters" });
        }

        const existingUser = await User.findOne({ email: cleanEmail });
        if (existingUser) {
            return res.json({ success: false, message: "Account already exists with this email" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name: name.trim(),
            email: cleanEmail,
            password: hashedPassword,
            role: 'user',
        });

        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role, name: user.name },
            process.env.JWT_SECRET
        );

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                bookmarks: user.bookmarks,
            },
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.json({ success: false, message: "Email and password are required" });
        }

        const cleanEmail = email.toLowerCase().trim();

        // Support the configured admin account from .env
        if (
            cleanEmail === (process.env.ADMIN_EMAIL || '').toLowerCase() &&
            password === process.env.ADMIN_PASSWORD
        ) {
            const adminUser = await getOrCreateAdminUser(cleanEmail, password);
            const token = jwt.sign(
                { id: adminUser._id, email: adminUser.email, role: 'admin', name: adminUser.name },
                process.env.JWT_SECRET
            );
            return res.json({
                success: true,
                token,
                user: {
                    id: adminUser._id,
                    name: adminUser.name,
                    email: adminUser.email,
                    role: adminUser.role,
                    bookmarks: adminUser.bookmarks,
                },
            });
        }

        const user = await User.findOne({ email: cleanEmail });
        if (!user) {
            return res.json({ success: false, message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role, name: user.name },
            process.env.JWT_SECRET
        );

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                bookmarks: user.bookmarks,
            },
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const getCurrentUser = async (req, res) => {
    try {
        if (!req.user?.id) {
            return res.json({ success: true, user: req.user });
        }
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.json({ success: true, user: req.user });
        }
        res.json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                bookmarks: user.bookmarks,
            },
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const toggleBookmark = async (req, res) => {
    try {
        const { blogId } = req.body;
        if (!blogId) {
            return res.json({ success: false, message: "Blog ID is required" });
        }

        const user = await User.findById(req.user.id);
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        const exists = user.bookmarks.some((id) => id.toString() === blogId);
        if (exists) {
            user.bookmarks = user.bookmarks.filter((id) => id.toString() !== blogId);
        } else {
            user.bookmarks.push(blogId);
        }

        await user.save();

        res.json({
            success: true,
            bookmarked: !exists,
            bookmarks: user.bookmarks,
            message: exists ? "Removed from bookmarks" : "Saved to bookmarks",
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const getBookmarks = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate({
            path: 'bookmarks',
            match: { isPublished: true },
        });
        const bookmarks = (user?.bookmarks || []).filter(Boolean);
        res.json({ success: true, bookmarks });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};
