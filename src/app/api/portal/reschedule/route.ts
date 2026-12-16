import { NextResponse } from 'next/server';
import {
  dispatchConfirmationEmail,
  resolvePortalRegistration,
  sanitizeRegistration,
  saveStore,
} from '@/lib/serverStore';
import type { SessionDay } from '@/types/webinar';
import { SESSION_DAYS } from '@/utils/webinarLogic';

export async function PATCH(request: Request) {
  const rec = resolvePortalRegistration(request.headers.get('authorization'));
  if (!rec) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { selectedSessionDay } = (await request.json().catch(() => ({}))) as {
    selectedSessionDay?: SessionDay;
  };
  if (!selectedSessionDay || !SESSION_DAYS.includes(selectedSessionDay)) {
    return NextResponse.json(
      { error: 'Choose either Saturday or Sunday.' },
      { status: 400 }
    );
  }

  if (rec.selectedSessionDay !== selectedSessionDay) {
    rec.selectedSessionDay = selectedSessionDay;
    rec.rescheduledCount = (rec.rescheduledCount || 0) + 1;
    saveStore();
  }

  const updatedEmail = dispatchConfirmationEmail(rec, 'rescheduled');

  return NextResponse.json({
    registration: sanitizeRegistration(rec),
    latestEmail: updatedEmail,
  });
}
