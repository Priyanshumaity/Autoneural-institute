import { NextResponse } from 'next/server';
import {
  dispatchConfirmationEmail,
  getRazorpaySecret,
  getSessionDateForDay,
  getStore,
  issuePortalToken,
  sanitizeRegistration,
  saveStore,
} from '@/lib/serverStore';
import { verifyRazorpaySignature } from '@/utils/paymentCrypto';

export async function POST(request: Request) {
  const { registrationId, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
    (await request.json().catch(() => ({}))) as {
      registrationId?: string;
      razorpayOrderId?: string;
      razorpayPaymentId?: string;
      razorpaySignature?: string;
    };

  const store = getStore();
  const rec = store.registrations.find(
    (r) => r.id === registrationId && r.razorpayOrderId === razorpayOrderId
  );
  if (!rec) {
    return NextResponse.json(
      { verified: false, error: 'Registration order not found.' },
      { status: 404 }
    );
  }

  const isValid = verifyRazorpaySignature({
    orderId: razorpayOrderId || '',
    paymentId: razorpayPaymentId || '',
    signature: razorpaySignature || '',
    secret: getRazorpaySecret(),
  });

  if (!isValid) {
    rec.paymentStatus = 'failed';
    rec.failureReason = 'Cryptographic signature verification failed.';
    saveStore();
    return NextResponse.json(
      { verified: false, error: 'Invalid payment signature.' },
      { status: 400 }
    );
  }

  rec.paymentStatus = 'confirmed';
  rec.razorpayPaymentId = razorpayPaymentId;
  rec.confirmedAtIso = new Date().toISOString();
  rec.failureReason = undefined;

  const confirmationEmail = dispatchConfirmationEmail(rec, 'payment_confirmed');
  const portalToken = issuePortalToken(rec.id);

  return NextResponse.json({
    verified: true,
    receiptNumber: `RCPT-${rec.registrationCode}`,
    portalToken,
    registration: sanitizeRegistration(rec),
    confirmationEmail,
    accessPacket: {
      liveJoinUrl: store.webinarConfig.liveJoinUrl,
      whatsappCommunityUrl: store.webinarConfig.whatsappCommunityUrl,
      resourceVaultUrl: '/portal',
      nextSessionDate: getSessionDateForDay(store.webinarConfig, rec.selectedSessionDay),
    },
  });
}
