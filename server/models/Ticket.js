import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    ticketCode: { type: String, required: true, unique: true },
    quantity: { type: Number, required: true, default: 1 },
    totalPrice: { type: Number, required: true },
    status: {
        type: String,
        enum: ['confirmed', 'cancelled', 'refunded'],
        default: 'confirmed'
    },
    purchaseDate: { type: Date, default: Date.now },
    qrCode: { type: String } // Data URL or path
}, { timestamps: true });

const Ticket = mongoose.model('Ticket', ticketSchema);
export default Ticket;
