import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { generateCode, getStore, saveStore } from '@/lib/serverStore';
import type { RegistrationInput, RegistrationRecord } from '@/types/webinar';
import { hashPasscode } from '@/utils/paymentCrypto';
import { normalizeIndianMobile, validateRegistrationInput } from '@/utils/webinarLogic';

export async function POST(request: Request) {
  let body: RegistrationInput;
  try {
    body = (await request.json()) as RegistrationInput;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const errors = validateRegistrationInput(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { error: 'Please review the highlighted fields.', fieldErrors: errors },
      { status: 400 }
    );
  }

  const store = getStore();
  if (store.webinarConfig.offerStatus !== 'active') {
    return NextResponse.json(
      { error: store.webinarConfig.expiredMessage || 'Registrations are currently closed.' },
      { status: 400 }
    );
  }

  const amountInr = store.webinarConfig.offerPriceInr;
  const amountPaise = Math.round(amountInr * 100);
  const registrationId = crypto.randomUUID();
  const registrationCode = generateCode('AN-2026');
  const normalizedMobile = normalizeIndianMobile(body.mobile);
  const portalPasswordHash = hashPasscode((body.portalPassword || '').trim());

  let orderId = `order_an_${crypto.randomBytes(6).toString('hex')}`;
  let mode: 'razorpay_live' | 'razorpay_test_sandbox' = 'razorpay_test_sandbox';
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (keyId && keySecret) {
    try {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
      const rzpResp = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${auth}`,
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: 'INR',
          receipt: registrationCode,
        }),
      });
      if (rzpResp.ok) {
        const rzpOrder = (await rzpResp.json()) as { id: string };
        orderId = rzpOrder.id;
        mode = 'razorpay_live';
      }
    } catch {
      // Fallback cleanly to sandbox order flow
    }
  }

  const record: RegistrationRecord = {
    id: registrationId,
    registrationCode,
    fullName: body.fullName.trim(),
    email: body.email.trim().toLowerCase(),
    mobile: normalizedMobile,
    ageGroup: body.ageGroup,
    currentStatus: body.currentStatus,
    selectedSessionDay: body.selectedSessionDay,
    background: (body.background || '').trim(),
    portalPasswordHash,
    amountInr,
    currency: 'INR',
    paymentStatus: 'pending',
    razorpayOrderId: orderId,
    createdAtIso: new Date().toISOString(),
    checklistCompletedIds: [],
    rescheduledCount: 0,
    communicationLog: {
      emailStatus: 'not_sent',
      whatsappStatus: 'not_sent',
      note: 'Pending payment verification.',
    },
  };

  store.registrations.unshift(record);
  saveStore();

  return NextResponse.json({
    registrationId,
    registrationCode,
    orderId,
    amountInr,
    amountPaise,
    currency: 'INR',
    mode,
    razorpayKeyId: mode === 'razorpay_live' ? keyId : undefined,
    prefill: {
      name: record.fullName,
      email: record.email,
      contact: `+91${record.mobile}`,
    },
  });
}
