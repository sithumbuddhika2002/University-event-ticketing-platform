import express from 'express';
import { toggleBookmark, getBookmarkedEvents } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/bookmarks/:eventId', protect, toggleBookmark);
router.get('/bookmarks', protect, getBookmarkedEvents);

export default router;
