import { generateTicketPDF } from './server/utils/pdfGenerator.js';
import fs from 'fs';
import { PassThrough } from 'stream';

const mockTicket = {
    ticketCode: 'TST123',
    quantity: 2,
    totalPrice: 100.00,
    status: 'valid',
    qrCode: null
};

const mockEvent = {
    title: 'Startup Networking Night',
    category: 'Workshops',
    date: '2026-03-10T00:00:00.000Z',
    time: '08:30',
    venue: 'G1305'
};

const mockUser = {
    name: 'Sithu',
    email: 'sithu@example.com'
};

const stream = new PassThrough();
stream.pipe(fs.createWriteStream('test_ticket.pdf'));

const resMock = Object.assign(stream, {
    setHeader: () => { }
});

generateTicketPDF(mockTicket, mockEvent, mockUser, resMock);
console.log('PDF Generated to test_ticket.pdf');
