import nodemailer from 'nodemailer';

export async function sendContactNotification({ name, email, phone, message }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.log('[mailer] SMTP not configured — skipping email. Message stored in DB.');
    return false;
  }
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  await transporter.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to: SMTP_TO || SMTP_USER,
    subject: `New contact message from ${name}`,
    text: `From: ${name} <${email}>\nPhone: ${phone || '-'}\n\n${message}`,
  });
  return true;
}
