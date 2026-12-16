import { NextResponse } from 'next/server';
import { getStore, issuePortalToken, sanitizeRegistration } from '@/lib/serverStore';
import { verifyPasscode } from '@/utils/paymentCrypto';
import { normalizeIndianMobile } from '@/utils/webinarLogic';

export async function POST(request: Request) {
  const { email, password, accessKey } = (await request.json().catch(() => ({}))) as {
    email?: string;
    password?: string;
    accessKey?: string;
  };

  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanSecret = (password || accessKey || '').trim();
  if (!cleanEmail || !cleanSecret) {
    return NextResponse.json(
      { error: 'Enter your registered email ID and password (or Booking Code).' },
      { status: 400 }
    );
  }

  const store = getStore();
  const normalizedPhone = normalizeIndianMobile(cleanSecret);

  const match = store.registrations.find((r) => {
    if (r.paymentStatus !== 'confirmed' || r.email !== cleanEmail) return false;
    const passwordMatches = Boolean(
      r.portalPasswordHash && verifyPasscode(cleanSecret, r.portalPasswordHash)
    );
    const codeMatches = r.registrationCode.toUpperCase() === cleanSecret.toUpperCase();
    const phoneMatches = normalizedPhone.length === 10 && r.mobile === normalizedPhone;
    return passwordMatches || codeMatches || phoneMatches;
  });

  if (!match) {
    return NextResponse.json(
      {
        error:
          'Invalid email ID or password. Use the Email & Password you set in the checkout form (or your Booking Code from email).',
      },
      { status: 401 }
    );
  }

  const portalToken = issuePortalToken(match.id);
  const latestEmail = store.emailLogs.find((e) => e.registrationId === match.id);
  const tickets = store.supportTickets.filter((t) => t.registrationId === match.id);

  return NextResponse.json({
    portalToken,
    registration: sanitizeRegistration(match),
    webinarConfig: store.webinarConfig,
    bonuses: store.bonuses,
    latestEmail,
    tickets,
  });
}
