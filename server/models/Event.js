import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    venue: { type: String, required: true },
    category: {
        type: String,
        enum: ['Conferences', 'Workshops', 'Concerts', 'Sports', 'Exhibitions', 'Career Fairs', 'Other'],
        required: true
    },
    totalTickets: { type: Number, required: true },
    availableTickets: { type: Number, required: true },
    price: { type: Number, required: true, default: 0 },
    image: { type: String, default: 'https://via.placeholder.com/800x400?text=Event+Image' },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);
export default Event;
