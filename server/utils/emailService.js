import nodemailer from 'nodemailer';

export const sendPurchaseConfirmation = async (userEmail, userName, eventTitle, ticketCode, quantity) => {
  try {
    let transporter;
    const isDefaultCreds = !process.env.EMAIL_USER || process.env.EMAIL_USER === 'REPLACE_WITH_USER';

    if (isDefaultCreds) {
      console.log('Using Ethereal Mail for testing since real credentials are not provided.');
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        }
      });
    } else {
      transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'sandbox.smtp.mailtrap.io',
        port: process.env.EMAIL_PORT || 2525,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });
    }

    const mailOptions = {
      from: '"University Events" <noreply@unievents.com>',
      to: userEmail,
      subject: `Ticket Confirmation for ${eventTitle}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
          <h2 style="color: #333;">Hi ${userName},</h2>
          <p>Thank you for your purchase! Your tickets for <strong>${eventTitle}</strong> are confirmed.</p>
          <div style="background-color: #fff; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <h3>Order Details:</h3>
            <p><strong>Ticket Code:</strong> ${ticketCode}</p>
            <p><strong>Quantity:</strong> ${quantity}</p>
          </div>
          <p>You can download your e-ticket PDF from your dashboard.</p>
          <p>Best regards,<br>University Events Team</p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Confirmation email sent: %s', info.messageId);

    if (isDefaultCreds) {
      console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    }
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
