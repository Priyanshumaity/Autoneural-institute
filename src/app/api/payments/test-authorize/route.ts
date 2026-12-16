import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getRazorpaySecret, getStore } from '@/lib/serverStore';
import { signRazorpayOrderPayment } from '@/utils/paymentCrypto';

export async function POST(request: Request) {
  const { registrationId, orderId } = (await request.json().catch(() => ({}))) as {
    registrationId?: string;
    orderId?: string;
  };
  const store = getStore();
  const rec = store.registrations.find(
    (r) => r.id === registrationId && r.razorpayOrderId === orderId
  );
  if (!rec) {
    return NextResponse.json({ error: 'Order record not found.' }, { status: 404 });
  }

  const paymentId = `pay_an_${crypto.randomBytes(6).toString('hex')}`;
  const signature = signRazorpayOrderPayment(
    rec.razorpayOrderId,
    paymentId,
    getRazorpaySecret()
  );

  return NextResponse.json({
    razorpayOrderId: rec.razorpayOrderId,
    razorpayPaymentId: paymentId,
    razorpaySignature: signature,
  });
}
