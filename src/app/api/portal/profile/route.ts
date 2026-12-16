import { NextResponse } from 'next/server';
import { resolvePortalRegistration, sanitizeRegistration, saveStore } from '@/lib/serverStore';
import type { AgeGroup, ParticipantStatus } from '@/types/webinar';
import { AGE_GROUPS, PARTICIPANT_STATUSES } from '@/utils/webinarLogic';

export async function PATCH(request: Request) {
  const rec = resolvePortalRegistration(request.headers.get('authorization'));
  if (!rec) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    fullName?: string;
    ageGroup?: AgeGroup;
    currentStatus?: ParticipantStatus;
    background?: string;
  };

  if (typeof body.fullName === 'string') {
    const trimmed = body.fullName.trim();
    if (trimmed.length < 2 || trimmed.length > 100) {
      return NextResponse.json(
        { error: 'Full name must be between 2 and 100 characters.' },
        { status: 400 }
      );
    }
    rec.fullName = trimmed;
  }

  if (body.ageGroup && AGE_GROUPS.includes(body.ageGroup)) {
    rec.ageGroup = body.ageGroup;
  }

  if (body.currentStatus && PARTICIPANT_STATUSES.includes(body.currentStatus)) {
    rec.currentStatus = body.currentStatus;
  }

  if (typeof body.background === 'string') {
    rec.background = body.background.trim().slice(0, 160);
  }

  saveStore();
  return NextResponse.json({ registration: sanitizeRegistration(rec) });
}
