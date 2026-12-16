import { NextResponse } from 'next/server';
import { verifyAdminLogin } from '@/lib/serverStore';

export async function POST(request: Request) {
  const { passcode } = (await request.json().catch(() => ({}))) as {
    passcode?: string;
  };
  if (typeof passcode !== 'string' || !passcode.trim()) {
    return NextResponse.json({ error: 'Enter your admin passcode.' }, { status: 400 });
  }
  const result = verifyAdminLogin(passcode);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 401 });
  }
  return NextResponse.json({ ok: true, adminToken: result.token });
}
