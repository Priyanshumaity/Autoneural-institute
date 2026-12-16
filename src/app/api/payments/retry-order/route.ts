import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getStore, saveStore } from '@/lib/serverStore';

export async function POST(request: Request) {
  const { registrationId } = (await request.json().catch(() => ({}))) as {
    registrationId?: string;
  };
  const store = getStore();
  const rec = store.registrations.find((r) => r.id === registrationId);
  if (!rec) {
    return NextResponse.json({ error: 'Registration record not found.' }, { status: 404 });
  }

  const newOrderId = `order_an_${crypto.randomBytes(6).toString('hex')}`;
  rec.razorpayOrderId = newOrderId;
  rec.paymentStatus = 'pending';
  rec.failureReason = undefined;
  saveStore();

  return NextResponse.json({
    registrationId: rec.id,
    registrationCode: rec.registrationCode,
    orderId: newOrderId,
    amountInr: rec.amountInr,
    amountPaise: Math.round(rec.amountInr * 100),
    currency: 'INR',
    mode: 'razorpay_test_sandbox',
    prefill: {
      name: rec.fullName,
      email: rec.email,
      contact: `+91${rec.mobile}`,
    },
  });
}
