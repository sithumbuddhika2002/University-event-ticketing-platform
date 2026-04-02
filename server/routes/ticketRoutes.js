import express from 'express';
import { purchaseTicket, getMyTickets, downloadTicketPDF, cancelTicket, refundTicket } from '../controllers/ticketController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.post('/purchase', protect, purchaseTicket);
router.get('/my-tickets', protect, getMyTickets);
router.get('/:id/download', protect, downloadTicketPDF);
router.post('/:id/cancel', protect, cancelTicket);
router.post('/:id/refund', protect, admin, refundTicket);

export default router;
