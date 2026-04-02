import User from '../models/User.js';
import Event from '../models/Event.js';

// @desc    Toggle bookmark status for an event
// @route   POST /api/users/bookmarks/:eventId
// @access  Private
export const toggleBookmark = async (req, res) => {
    try {
        const { eventId } = req.params;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        const savedEvents = user.savedEvents || [];
        const isBookmarked = savedEvents.some(id => id.toString() === eventId.toString());

        if (isBookmarked) {
            // Remove bookmark
            user.savedEvents = savedEvents.filter(id => id.toString() !== eventId.toString());
        } else {
            // Add bookmark
            if (!user.savedEvents) {
                user.savedEvents = [];
            }
            user.savedEvents.push(eventId);
        }

        await user.save();

        res.json({
            message: isBookmarked ? 'Event removed from bookmarks' : 'Event bookmarked',
            savedEvents: user.savedEvents
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user's bookmarked events
// @route   GET /api/users/bookmarks
// @access  Private
export const getBookmarkedEvents = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('savedEvents');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user.savedEvents || []);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
