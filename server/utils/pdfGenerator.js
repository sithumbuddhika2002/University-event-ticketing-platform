import PDFDocument from 'pdfkit';

export const generateTicketPDF = (ticket, event, user, res) => {
    // 1. Create a document with A4 size and 0 margins (we will handle padding manually)
    const doc = new PDFDocument({
        size: 'A4',
        margin: 0,
        layout: 'portrait'
    });

    const pageWidth = doc.page.width;
    const pageHeight = doc.page.height;

    // Set response headers
    res.setHeader('Content-disposition', `attachment; filename=Ticket-${ticket.ticketCode}.pdf`);
    res.setHeader('Content-type', 'application/pdf');

    doc.pipe(res);

    // --- Colors & Branding ---
    const primaryColor = '#0f172a';      // Slate 900
    const accentColor = '#3b82f6';       // Blue 500
    const textMain = '#171717';          // Neutral 900
    const textMuted = '#737373';         // Neutral 500
    const bgSurface = '#ffffff';
    const borderLight = '#e5e7eb';       // Neutral 200
    const bgInset = '#f3f4f6';           // Neutral 100

    let statusColor = '#22c55e'; // Green 500
    if (ticket.status === 'cancelled') statusColor = '#f59e0b'; // Amber 500
    if (ticket.status === 'refunded') statusColor = '#ef4444'; // Red 500

    // --- Header Top Bar ---
    const headerHeight = 160;
    doc.rect(0, 0, pageWidth, headerHeight).fill(primaryColor);

    // Header Content
    doc.fillColor(bgSurface)
        .fontSize(32)
        .font('Helvetica-Bold')
        .text('UniTix', 50, 55, { align: 'left' });

    doc.fillColor('rgba(255, 255, 255, 0.7)')
        .fontSize(12)
        .font('Helvetica')
        .text('UNIVERSITY EVENT TICKETING PLATFORM', 50, 95, { align: 'left', characterSpacing: 1.5 });

    doc.fillColor(accentColor)
        .fontSize(24)
        .font('Helvetica-Bold')
        .text('E-TICKET', pageWidth - 200, 60, { width: 150, align: 'right' });


    // --- Ticket Container (Stub) ---
    const startY = headerHeight + 50;
    const paddingX = 50;
    const innerWidth = pageWidth - (paddingX * 2);

    // Outer border for the ticket box
    doc.rect(paddingX, startY, innerWidth, 420)
        .lineWidth(1.5)
        .strokeColor(borderLight)
        .stroke();

    // Event Header Box (Top of ticket)
    doc.rect(paddingX, startY, innerWidth, 100).fill(bgInset);
    doc.rect(paddingX, startY, innerWidth, 100).strokeColor(borderLight).lineWidth(1.5).stroke();

    // --- Event Title & Category ---
    doc.fillColor(textMain)
        .fontSize(22)
        .font('Helvetica-Bold')
        .text(event.title, paddingX + 30, startY + 30, { width: innerWidth - 60, ellipsis: true });

    // Category Badge
    doc.fillColor(accentColor)
        .fontSize(10)
        .font('Helvetica-Bold')
        .text(event.category.toUpperCase(), paddingX + 30, startY + 65, { characterSpacing: 1 });

    // --- Grid Area: Date & Location ---
    const detailsY = startY + 120;
    const col2X = paddingX + innerWidth / 2 + 20;

    // Date & Time
    doc.fillColor(textMuted).fontSize(10).font('Helvetica-Bold').text('DATE & TIME', paddingX + 30, detailsY);
    doc.fillColor(textMain).fontSize(12).font('Helvetica').text(`${new Date(event.date).toLocaleDateString()}`, paddingX + 30, detailsY + 15);
    doc.fillColor(textMuted).fontSize(11).text(event.time, paddingX + 30, detailsY + 30);

    // Location
    doc.fillColor(textMuted).fontSize(10).font('Helvetica-Bold').text('LOCATION', col2X, detailsY);
    doc.fillColor(textMain).fontSize(12).font('Helvetica').text(event.venue, col2X, detailsY + 15, { width: innerWidth / 2 - 40, height: 40 });

    // --- Divider Dashed Line ---
    const dividerY = detailsY + 70;
    doc.moveTo(paddingX + 30, dividerY)
        .lineTo(paddingX + innerWidth - 30, dividerY)
        .lineWidth(1)
        .dash(5, { space: 5 })
        .strokeColor(borderLight)
        .stroke();

    // Reset dash
    doc.undash();

    // --- Order Details & Attendee ---
    const orderY = dividerY + 30;

    // Attendee Info
    doc.fillColor(textMuted).fontSize(10).font('Helvetica-Bold').text('ATTENDEE', paddingX + 30, orderY);
    doc.fillColor(textMain).fontSize(12).font('Helvetica-Bold').text(user.name, paddingX + 30, orderY + 15);
    doc.fillColor(textMuted).fontSize(11).font('Helvetica').text(user.email, paddingX + 30, orderY + 30);

    // Ticket Info
    doc.fillColor(textMuted).fontSize(10).font('Helvetica-Bold').text('TICKET INFO', col2X, orderY);
    doc.fillColor(textMain).fontSize(11).font('Helvetica').text(`Code: `, col2X, orderY + 15, { continued: true });
    doc.font('Helvetica-Bold').text(ticket.ticketCode);
    doc.font('Helvetica').text(`Quantity: `, col2X, orderY + 30, { continued: true });
    doc.font('Helvetica-Bold').text(`${ticket.quantity}x`);
    doc.font('Helvetica').text(`Total Paid: `, col2X, orderY + 45, { continued: true });
    doc.font('Helvetica-Bold').text(`Rs. ${ticket.totalPrice.toFixed(2)}`);

    // Status
    doc.font('Helvetica-Bold').fontSize(14).fillColor(statusColor).text(ticket.status.toUpperCase(), col2X, orderY + 70, { characterSpacing: 1.5 });

    // --- QR Code Section (Bottom of ticket box) ---
    if (ticket.qrCode) {
        try {
            const base64Data = ticket.qrCode.replace(/^data:image\/png;base64,/, '');
            const imgBuffer = Buffer.from(base64Data, 'base64');
            // Place QR Code on the left side, aligned with Attendee
            doc.image(imgBuffer, paddingX + 30, orderY + 60, { width: 90 });
        } catch (e) {
            console.error('Error generating QR code in PDF', e);
        }
    }


    // --- Footer Notes ---
    const footerY = startY + 450;
    doc.fillColor(textMuted)
        .fontSize(9)
        .font('Helvetica')
        .text('Please present this ticket (printed or on a mobile device) at the event entrance.', paddingX, footerY, { align: 'center', width: innerWidth });

    doc.text(`Generated on ${new Date().toLocaleString()}`, paddingX, footerY + 15, { align: 'center', width: innerWidth });


    // Finalize PDF file
    doc.end();
};
