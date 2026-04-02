import Event from '../models/Event.js';

// @desc    Get all events
// @route   GET /api/events
export const getEvents = async (req, res) => {
    try {
        const events = await Event.find({}).sort({ date: 1 });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single event
// @route   GET /api/events/:id
export const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (event) {
            res.json(event);
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create an event
// @route   POST /api/events
// @access  Private/Admin
export const createEvent = async (req, res) => {
    try {
        const { title, description, date, time, venue, category, totalTickets, price, image } = req.body;

        const event = new Event({
            title,
            description,
            date,
            time,
            venue,
            category,
            totalTickets,
            availableTickets: totalTickets,
            price,
            image: image || 'https://via.placeholder.com/800x400?text=Event+Image',
            organizer: req.user._id,
        });

        const createdEvent = await event.save();
        res.status(201).json(createdEvent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private/Admin
export const updateEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (event) {
            if (req.body.title) event.title = req.body.title;
            if (req.body.description) event.description = req.body.description;
            if (req.body.date) event.date = req.body.date;
            if (req.body.time) event.time = req.body.time;
            if (req.body.venue) event.venue = req.body.venue;
            if (req.body.category) event.category = req.body.category;
            if (req.body.price !== undefined) event.price = req.body.price;
            if (req.body.image) event.image = req.body.image;

            // Update total tickets logic (careful with available)
            if (req.body.totalTickets) {
                const diff = req.body.totalTickets - event.totalTickets;
                event.totalTickets = req.body.totalTickets;
                event.availableTickets += diff;
            }

            const updatedEvent = await event.save();
            res.json(updatedEvent);
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private/Admin
export const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (event) {
            await event.deleteOne();
            res.json({ message: 'Event removed' });
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
