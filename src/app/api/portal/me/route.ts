import { NextResponse } from 'next/server';
import { getStore, resolvePortalRegistration, sanitizeRegistration } from '@/lib/serverStore';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const rec = resolvePortalRegistration(request.headers.get('authorization'));
  if (!rec) {
    return NextResponse.json(
      { error: 'Please sign in to access your Student LMS Portal.' },
      { status: 401 }
    );
  }

  const store = getStore();
  const latestEmail = store.emailLogs.find((e) => e.registrationId === rec.id);
  const tickets = store.supportTickets.filter((t) => t.registrationId === rec.id);

  return NextResponse.json({
    registration: sanitizeRegistration(rec),
    webinarConfig: store.webinarConfig,
    bonuses: store.bonuses,
    latestEmail,
    tickets,
  });
}
