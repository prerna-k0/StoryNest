import express from 'express';
import {
    getBookmarks,
    getCurrentUser,
    loginUser,
    registerUser,
    toggleBookmark
} from '../controllers/userController.js';
import auth from '../middleware/auth.js';

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.get('/me', auth, getCurrentUser);
userRouter.post('/bookmark', auth, toggleBookmark);
userRouter.get('/bookmarks', auth, getBookmarks);

export default userRouter;
