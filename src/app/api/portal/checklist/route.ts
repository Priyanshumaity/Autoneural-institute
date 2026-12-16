import { NextResponse } from 'next/server';
import { resolvePortalRegistration, saveStore } from '@/lib/serverStore';

export async function POST(request: Request) {
  const rec = resolvePortalRegistration(request.headers.get('authorization'));
  if (!rec) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { itemId } = (await request.json().catch(() => ({}))) as { itemId?: string };
  if (!itemId || typeof itemId !== 'string' || itemId.length > 48) {
    return NextResponse.json({ error: 'Invalid checklist item.' }, { status: 400 });
  }

  const current = new Set(rec.checklistCompletedIds || []);
  if (current.has(itemId)) {
    current.delete(itemId);
  } else {
    current.add(itemId);
  }
  rec.checklistCompletedIds = Array.from(current);
  saveStore();

  return NextResponse.json({ checklistCompletedIds: rec.checklistCompletedIds });
}
