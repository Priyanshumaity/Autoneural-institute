import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getStore, resolvePortalRegistration, saveStore } from '@/lib/serverStore';
import type { SupportTicket } from '@/types/webinar';

export async function POST(request: Request) {
  const rec = resolvePortalRegistration(request.headers.get('authorization'));
  if (!rec) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { topic, message } = (await request.json().catch(() => ({}))) as {
    topic?: string;
    message?: string;
  };
  const cleanTopic = (topic || 'Workshop Doubt').trim().slice(0, 80);
  const cleanMsg = (message || '').trim();
  if (cleanMsg.length < 5 || cleanMsg.length > 1000) {
    return NextResponse.json(
      { error: 'Please write at least 5 characters describing your question.' },
      { status: 400 }
    );
  }

  const ticket: SupportTicket = {
    id: `tkt_${crypto.randomBytes(4).toString('hex')}`,
    registrationId: rec.id,
    studentName: rec.fullName,
    studentEmail: rec.email,
    topic: cleanTopic,
    message: cleanMsg,
    createdAtIso: new Date().toISOString(),
    status: 'open',
  };

  const store = getStore();
  store.supportTickets.unshift(ticket);
  saveStore();

  return NextResponse.json({ ticket });
}
