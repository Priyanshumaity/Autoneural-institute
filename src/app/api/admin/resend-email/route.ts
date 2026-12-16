import { NextResponse } from 'next/server';
import {
  dispatchConfirmationEmail,
  getStore,
  sanitizeRegistration,
  verifyAdminBearerHeader,
} from '@/lib/serverStore';

export async function POST(request: Request) {
  if (!verifyAdminBearerHeader(request.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 401 });
  }

  const { registrationId } = (await request.json().catch(() => ({}))) as {
    registrationId?: string;
  };
  const store = getStore();
  const rec = store.registrations.find((r) => r.id === registrationId);
  if (!rec) {
    return NextResponse.json({ error: 'Registration not found.' }, { status: 404 });
  }

  const email = dispatchConfirmationEmail(rec, 'admin_resend');
  return NextResponse.json({ email, registration: sanitizeRegistration(rec) });
}
