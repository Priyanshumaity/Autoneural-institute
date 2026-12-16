import { NextResponse } from 'next/server';
import { getAdminAuthStatus } from '@/lib/serverStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(getAdminAuthStatus());
}
