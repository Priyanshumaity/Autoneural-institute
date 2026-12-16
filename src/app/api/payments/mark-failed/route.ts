import { NextResponse } from 'next/server';
import { getStore, saveStore } from '@/lib/serverStore';

export async function POST(request: Request) {
  const { registrationId, reason } = (await request.json().catch(() => ({}))) as {
    registrationId?: string;
    reason?: string;
  };
  const store = getStore();
  const rec = store.registrations.find((r) => r.id === registrationId);
  if (rec && rec.paymentStatus !== 'confirmed') {
    rec.paymentStatus = 'failed';
    rec.failureReason = reason || 'Checkout cancelled before completion.';
    saveStore();
  }
  return NextResponse.json({ ok: true });
}
