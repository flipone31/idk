const crypto = require('crypto');
const nodemailer = require('nodemailer');

const STORE = new Map();
const OTP_LENGTH = 6;
const OTP_TTL_MS = 1000 * 60 * 5; // 5 minutes
const MAX_ATTEMPTS = 5;

function generateNumericOTP(len = OTP_LENGTH) {
  let s = '';
  while (s.length < len) {
    s += Math.floor(Math.random() * 10);
  }
  return s;
}

async function sendByEmail(to, otp) {
  const host = process.env.SMTP_HOST;
  if (!host) {
    console.log(`[OTP] (mock-send) to=${to} otp=${otp}`);
    return { mock: true };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    } : undefined
  });

  const from = process.env.FROM_EMAIL || 'no-reply@example.com';

  const info = await transporter.sendMail({
    from,
    to,
    subject: 'Your OTP code',
    text: `Your one-time passcode is: ${otp}. It expires in 5 minutes.`
  });
  console.log('email sent', info && info.messageId);
  return info;
}

async function generateOTP(username, contact, method = 'email') {
  const now = Date.now();
  const existing = STORE.get(username);
  if (existing && existing.lastRequestAt && now - existing.lastRequestAt < 1000 * 10) {
    throw new Error('Too many requests. Wait a few seconds.');
  }

  const otp = generateNumericOTP();
  const entry = {
    otp,
    createdAt: now,
    expiresAt: now + OTP_TTL_MS,
    attempts: 0,
    contact: contact || null
  };
  STORE.set(username, entry);

  // try to send via email when contact looks like an email
  if (method === 'email' && contact) {
    try {
      const info = await sendByEmail(contact, otp);
      return { sent: true, info };
    } catch (err) {
      console.error('failed to send email', err);
      return { sent: false };
    }
  }

  // otherwise log to console (for phone or mock)
  console.log(`[OTP] ${username} -> ${otp} (expires ${new Date(entry.expiresAt).toISOString()})`);
  return { sent: false };
}

function verifyOTP(username, otp) {
  const entry = STORE.get(username);
  if (!entry) return { ok: false, error: 'no_otp' };
  const now = Date.now();
  if (now > entry.expiresAt) {
    STORE.delete(username);
    return { ok: false, error: 'expired' };
  }
  if (entry.attempts >= MAX_ATTEMPTS) {
    STORE.delete(username);
    return { ok: false, error: 'too_many_attempts' };
  }
  entry.attempts += 1;
  if (String(otp) === String(entry.otp)) {
    STORE.delete(username);
    return { ok: true };
  }
  if (entry.attempts >= MAX_ATTEMPTS) {
    STORE.delete(username);
    return { ok: false, error: 'too_many_attempts' };
  }
  STORE.set(username, entry);
  return { ok: false, error: 'invalid' };
}

module.exports = { generateOTP, verifyOTP };
