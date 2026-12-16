import { NextResponse } from 'next/server';
import { getStore, sanitizeRegistration, verifyAdminBearerHeader } from '@/lib/serverStore';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  if (!verifyAdminBearerHeader(request.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 401 });
  }
  const store = getStore();
  return NextResponse.json({
    webinarConfig: store.webinarConfig,
    trainers: store.trainers,
    bonuses: store.bonuses,
    registrations: store.registrations.map(sanitizeRegistration),
    emailLogs: store.emailLogs,
    supportTickets: store.supportTickets,
  });
}
