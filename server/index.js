import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 3001;
const DEFAULT_RECEIVER = 'willicarterprabhu.28csb@licet.ac.in';

app.use(cors());
app.use(express.json());

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.post('/api/contact', async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
  }

  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || DEFAULT_RECEIVER;

  if (!smtpUser || !smtpPass) {
    console.error('[Contact Form] Missing SMTP_USER or SMTP_PASS in .env');
    return res.status(500).json({
      success: false,
      error: 'Email service is not configured. Add SMTP_USER and SMTP_PASS in .env.',
    });
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  try {
    await transporter.verify();
    console.log(`[Contact Form] SMTP connection verified (${smtpHost}:${smtpPort})`);

    const info = await transporter.sendMail({
      from: `"${name.replace(/"/g, '')}" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `Portfolio Contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #222;">
          <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    console.log('[Contact Form] Nodemailer response:', {
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
      response: info.response,
    });

    const acceptedTarget = Array.isArray(info.accepted)
      ? info.accepted.some((addr) => String(addr).toLowerCase().includes(receiverEmail.toLowerCase()))
      : false;

    if (!acceptedTarget) {
      return res.status(502).json({
        success: false,
        error: 'SMTP server did not accept the recipient address.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully!',
    });
  } catch (err) {
    console.error('[Contact Form] SMTP error:', err.message || err);
    return res.status(500).json({
      success: false,
      error: 'Failed to send email. Please check your SMTP configuration.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Express contact API running on http://localhost:${PORT}`);
  console.log(`[Contact Form] Receiver: ${process.env.CONTACT_RECEIVER_EMAIL || DEFAULT_RECEIVER}`);
  console.log(`[Contact Form] SMTP_USER configured: ${Boolean(process.env.SMTP_USER)}`);
});
