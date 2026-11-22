/* =========================================================
   API ROUTE: /api/enquiry
   Method: POST
   Purpose: Receives and stores enquiry form submissions.
   
   Security:
   - Input validated server-side before DB write
   - Database credentials in environment variables only
   - IP address captured for basic spam tracking
   - No secrets exposed to client
========================================================= */

import { NextResponse } from 'next/server';

/* ── Prisma client helper ──────────────────────────────────
 * Safe dynamic access only when DATABASE_URL is present,
 * avoiding top-level await and webpack chunk splitting issues.
 */
let prisma = null;

function getPrisma() {
  if (!process.env.DATABASE_URL) return null;
  if (!prisma) {
    try {
      const { PrismaClient } = require('@prisma/client');
      prisma = new PrismaClient();
    } catch {
      return null;
    }
  }
  return prisma;
}

/* ── Validation helpers ──────────────────────────────── */
function isValidPhone(value) {
  const digits = value.replace(/[\s\-().+]/g, '');
  return /^\d{10,13}$/.test(digits);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/* ── POST handler ────────────────────────────────────── */
export async function POST(request) {
  /* 1. Parse request body */
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid request body.' },
      { status: 400 }
    );
  }

  const { fullName, phone, email, category, message } = body;

  /* 2. Server-side validation */
  const errors = {};

  if (!fullName?.trim()) errors.fullName = 'Full name is required.';
  if (!phone?.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Invalid phone number.';
  }
  if (email && !isValidEmail(email)) {
    errors.email = 'Invalid email address.';
  }
  if (!category?.trim()) errors.category = 'Enquiry category is required.';

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { success: false, message: 'Validation failed.', errors },
      { status: 422 }
    );
  }

  /* 3. Capture IP for spam tracking */
  const ipAddress =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    null;

  /* 4. Save to database (if configured) */
  const db = getPrisma();

  if (!db) {
    /*
     * Database not yet configured (Phase 1 Coming Soon holding state).
     * Log securely on the server and return a clear advisory message.
     */
    console.log('[enquiry API] Advisory enquiry received:', {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email?.trim() || null,
      category: category.trim(),
      message: message?.trim() || null,
      time: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Your enquiry has been received. Our advisory team will be in touch shortly.',
      },
      { status: 200 }
    );
  }

  try {
    await db.enquiry.create({
      data: {
        fullName:  fullName.trim(),
        phone:     phone.trim(),
        email:     email?.trim() || null,
        category:  category.trim(),
        message:   message?.trim() || null,
        ipAddress,
      },
    });
  } catch (dbError) {
    console.error('[enquiry API] Database error:', dbError);
    return NextResponse.json(
      { success: false, message: 'Unable to save your enquiry. Please try again or reach out via WhatsApp.' },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { success: true, message: 'Enquiry received. We will be in touch shortly.' },
    { status: 200 }
  );
}

/* Only POST is supported on this route */
export async function GET() {
  return NextResponse.json({ message: 'Method not allowed.' }, { status: 405 });
}
