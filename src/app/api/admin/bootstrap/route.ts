import { NextResponse } from 'next/server';
import { bootstrapAdminPasscode } from '@/lib/serverStore';

export async function POST(request: Request) {
  const { passcode } = (await request.json().catch(() => ({}))) as {
    passcode?: string;
  };
  if (typeof passcode !== 'string') {
    return NextResponse.json({ error: 'Passcode is required.' }, { status: 400 });
  }
  const result = bootstrapAdminPasscode(passcode);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  return NextResponse.json({ ok: true, adminToken: result.token });
}
