import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { isValidEmail, isValidPhone } from '@/lib/validations/formValidations';

export const runtime = 'nodejs';

const MAX_FIELD_LENGTHS = {
  fullName: 120,
  phone: 32,
  email: 254,
  category: 80,
  message: 5000,
  propertyName: 160,
  propertySlug: 160,
};

// A small per-process throttle. Use an edge/WAF rate limit for multi-instance deployments.
const recentSubmissions = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function cleanField(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function getClientKey(request) {
  // Only trust this header when the hosting platform overwrites it with the client IP.
  return request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(key, now = Date.now()) {
  const timestamps = (recentSubmissions.get(key) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX) {
    recentSubmissions.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  recentSubmissions.set(key, timestamps);

  // Bound memory usage in long-running single-process deployments.
  if (recentSubmissions.size > 1000) {
    for (const [storedKey, storedTimestamps] of recentSubmissions) {
      if (storedTimestamps.every((timestamp) => now - timestamp >= RATE_LIMIT_WINDOW_MS)) {
        recentSubmissions.delete(storedKey);
      }
    }
  }

  return false;
}

function createTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

function buildEmail(enquiry, submittedAt) {
  const fields = [
    ['Full name', enquiry.fullName],
    ['Phone number', enquiry.phone],
    ['Email address', enquiry.email || 'Not provided'],
    ['Enquiry category', enquiry.category],
    ...(enquiry.propertyName ? [['Property', enquiry.propertyName]] : []),
    ...(enquiry.propertySlug ? [['Property slug', enquiry.propertySlug]] : []),
    ['Additional message', enquiry.message || 'Not provided'],
    ['Submitted', submittedAt.toISOString()],
  ];

  const text = [
    'New Ghosh Realtors property enquiry',
    '',
    ...fields.map(([label, value]) => `${label}: ${value}`),
  ].join('\n');

  const rows = fields.map(([label, value]) => `
    <tr>
      <th align="left" valign="top" style="padding:12px 16px;border-bottom:1px solid #e7e4dc;color:#77766f;font-size:12px;font-weight:500;text-align:left;">${escapeHtml(label)}</th>
      <td valign="top" style="padding:12px 16px;border-bottom:1px solid #e7e4dc;color:#242522;font-size:14px;white-space:pre-wrap;word-break:break-word;">${escapeHtml(value)}</td>
    </tr>`).join('');

  const html = `<!doctype html>
  <html lang="en">
    <body style="margin:0;padding:32px 16px;background:#f3f1eb;font-family:Arial,sans-serif;color:#242522;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#fffefb;border:1px solid #dedcd4;border-collapse:collapse;">
        <tr><td style="padding:28px 24px;background:#20211f;color:#f8f7f2;">
          <p style="margin:0 0 8px;color:#d4c5a0;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Ghosh Realtors</p>
          <h1 style="margin:0;font-family:Georgia,serif;font-size:26px;font-weight:400;">New property enquiry</h1>
        </td></tr>
        <tr><td style="padding:16px 8px 8px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">${rows}
        </table></td></tr>
      </table>
    </body>
  </html>`;

  return { text, html };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid request body.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ success: false, message: 'Invalid request body.' }, { status: 400 });
  }

  const fullName = cleanField(body.fullName);
  const phone = cleanField(body.phone);
  const email = cleanField(body.email);
  const category = cleanField(body.category);
  const message = cleanField(body.message);
  const propertyName = cleanField(body.propertyName).replace(/[\r\n]+/g, ' ');
  const propertySlug = cleanField(body.propertySlug).replace(/[\r\n]+/g, '');
  const values = {
    fullName,
    phone,
    email,
    category,
    message,
    propertyName,
    propertySlug,
  };
  const errors = {};

  for (const [field, maxLength] of Object.entries(MAX_FIELD_LENGTHS)) {
    if (values[field].length > maxLength) errors[field] = `Must be ${maxLength} characters or fewer.`;
  }
  if (!fullName) errors.fullName = 'Full name is required.';
  if (!phone) errors.phone = 'Phone number is required.';
  else if (!isValidPhone(phone)) errors.phone = 'Invalid phone number.';
  if (!email) errors.email = 'Email address is required.';
  else if (!isValidEmail(email)) errors.email = 'Invalid email address.';
  if (!category) errors.category = 'Enquiry category is required.';

  if (Object.keys(errors).length) {
    return NextResponse.json({ success: false, message: 'Validation failed.', errors }, { status: 422 });
  }

  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { success: false, message: 'Too many enquiries were submitted. Please try again shortly.' },
      { status: 429 }
    );
  }

  const recipient = process.env.ENQUIRY_RECIPIENT_EMAIL || 'ghoshrealitykolkata@gmail.com';
  const sender = process.env.SMTP_FROM;
  const transport = createTransport();
  if (!recipient || !isValidEmail(recipient) || !sender || !isValidEmail(sender) || !transport) {
    console.error('[enquiry API] Email delivery is not configured.');
    return NextResponse.json(
      { success: false, message: 'Enquiry email is temporarily unavailable. Please contact us directly.' },
      { status: 503 }
    );
  }

  const submittedAt = new Date();
  const { text, html } = buildEmail(values, submittedAt);

  const subject = propertyName
    ? `New Property Enquiry (${propertyName}) — Ghosh Realtors`
    : 'New Property Enquiry — Ghosh Realtors';

  try {
    await transport.sendMail({
      from: sender,
      to: recipient,
      replyTo: email || undefined,
      subject,
      text,
      html,
    });
  } catch (error) {
    console.error('[enquiry API] Email delivery failed:', error?.code || 'unknown error');
    return NextResponse.json(
      { success: false, message: 'Unable to deliver your enquiry right now. Please try again or contact us directly.' },
      { status: 502 }
    );
  }

  return NextResponse.json(
    { success: true, message: 'Enquiry received. We will be in touch shortly.' },
    { status: 200 }
  );
}

export async function GET() {
  return NextResponse.json({ message: 'Method not allowed.' }, { status: 405 });
}
