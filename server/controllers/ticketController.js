import Ticket from '../models/Ticket.js';
import Event from '../models/Event.js';
import User from '../models/User.js';
import { sendPurchaseConfirmation } from '../utils/emailService.js';
import { generateTicketPDF } from '../utils/pdfGenerator.js';
import QRCode from 'qrcode';
import crypto from 'crypto';

// @desc    Purchase ticket(s)
// @route   POST /api/tickets/purchase
// @access  Private
export const purchaseTicket = async (req, res) => {
    try {
        const { eventId, quantity } = req.body;
        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        if (event.availableTickets < quantity) {
            return res.status(400).json({ message: 'Not enough tickets available' });
        }

        const ticketCode = crypto.randomBytes(4).toString('hex').toUpperCase() + '-' + Date.now().toString().slice(-4);
        const totalPrice = event.price * quantity;

        // Generate QR Code
        const qrData = JSON.stringify({ event: event.title, user: req.user.email, ticketCode });
        const qrCodeImage = await QRCode.toDataURL(qrData);

        const ticket = new Ticket({
            user: req.user._id,
            event: event._id,
            ticketCode,
            quantity,
            totalPrice,
            qrCode: qrCodeImage
        });

        const createdTicket = await ticket.save();

        // Update event available tickets
        event.availableTickets -= quantity;
        await event.save();

        // Send email
        await sendPurchaseConfirmation(req.user.email, req.user.name, event.title, ticketCode, quantity);

        res.status(201).json(createdTicket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user tickets
// @route   GET /api/tickets/my-tickets
// @access  Private
export const getMyTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find({ user: req.user._id }).populate('event', 'title date time venue category image');
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Download ticket PDF
// @route   GET /api/tickets/:id/download
// @access  Private
export const downloadTicketPDF = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id).populate('event');

        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        if (ticket.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const user = await User.findById(ticket.user);
        generateTicketPDF(ticket, ticket.event, user, res);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel ticket
// @route   POST /api/tickets/:id/cancel
// @access  Private
export const cancelTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id).populate('event');

        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        if (ticket.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        if (ticket.status === 'cancelled' || ticket.status === 'refunded') {
            return res.status(400).json({ message: `Ticket is already ${ticket.status}` });
        }

        // Must be before event to cancel
        const eventDate = new Date(ticket.event.date);
        if (new Date() >= eventDate) {
            return res.status(400).json({ message: 'Cannot cancel past events' });
        }

        ticket.status = 'cancelled';
        await ticket.save();

        // Re-add to available
        const event = await Event.findById(ticket.event._id);
        event.availableTickets += ticket.quantity;
        await event.save();

        res.json({ message: 'Ticket cancelled successfully', ticket });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Refund ticket
// @route   POST /api/tickets/:id/refund
// @access  Private/Admin
export const refundTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        if (ticket.status === 'refunded') {
            return res.status(400).json({ message: 'Ticket is already refunded' });
        }

        ticket.status = 'refunded';
        await ticket.save();

        res.json({ message: 'Ticket marked as refunded', ticket });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
