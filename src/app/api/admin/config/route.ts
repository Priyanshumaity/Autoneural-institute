import { NextResponse } from 'next/server';
import { getStore, saveStore, verifyAdminBearerHeader } from '@/lib/serverStore';
import type { OfferStatus, WebinarConfig } from '@/types/webinar';
import { isSafeHttpUrl } from '@/utils/paymentCrypto';

const VALID_OFFER_STATUSES: OfferStatus[] = ['active', 'expired', 'closed'];

export async function PUT(request: Request) {
  if (!verifyAdminBearerHeader(request.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 401 });
  }

  const patch = (await request.json().catch(() => null)) as Partial<WebinarConfig> | null;
  if (!patch || typeof patch !== 'object') {
    return NextResponse.json({ error: 'Invalid configuration payload.' }, { status: 400 });
  }

  const store = getStore();
  const next = { ...store.webinarConfig };

  if (typeof patch.title === 'string' && patch.title.trim().length >= 3) {
    next.title = patch.title.trim().slice(0, 160);
  }
  if (typeof patch.checkoutTitle === 'string' && patch.checkoutTitle.trim().length >= 3) {
    next.checkoutTitle = patch.checkoutTitle.trim().slice(0, 120);
  }
  if (typeof patch.offerPriceInr === 'number' && Number.isFinite(patch.offerPriceInr) && patch.offerPriceInr >= 1 && patch.offerPriceInr <= 50000) {
    next.offerPriceInr = Math.round(patch.offerPriceInr);
  }
  if (typeof patch.originalPriceInr === 'number' && Number.isFinite(patch.originalPriceInr) && patch.originalPriceInr >= 1 && patch.originalPriceInr <= 200000) {
    next.originalPriceInr = Math.round(patch.originalPriceInr);
  }
  if (typeof patch.gstLabel === 'string') {
    next.gstLabel = patch.gstLabel.trim().slice(0, 40);
  }
  if (typeof patch.gstNote === 'string') {
    next.gstNote = patch.gstNote.trim().slice(0, 200);
  }
  if (typeof patch.saturdayDate === 'string' && patch.saturdayDate.trim().length >= 3) {
    next.saturdayDate = patch.saturdayDate.trim().slice(0, 60);
  }
  if (typeof patch.sundayDate === 'string' && patch.sundayDate.trim().length >= 3) {
    next.sundayDate = patch.sundayDate.trim().slice(0, 60);
  }
  if (typeof patch.scheduleDays === 'string' && patch.scheduleDays.trim().length >= 3) {
    next.scheduleDays = patch.scheduleDays.trim().slice(0, 80);
  }
  if (typeof patch.scheduleTime === 'string' && patch.scheduleTime.trim().length >= 3) {
    next.scheduleTime = patch.scheduleTime.trim().slice(0, 60);
  }
  if (typeof patch.durationLabel === 'string' && patch.durationLabel.trim().length >= 2) {
    next.durationLabel = patch.durationLabel.trim().slice(0, 40);
  }
  if (typeof patch.meetingPlatform === 'string' && patch.meetingPlatform.trim().length >= 2) {
    next.meetingPlatform = patch.meetingPlatform.trim().slice(0, 40);
  }
  if (typeof patch.liveJoinUrl === 'string' && patch.liveJoinUrl.trim().length > 0) {
    if (!isSafeHttpUrl(patch.liveJoinUrl)) {
      return NextResponse.json(
        { error: 'Live Join URL must start with https:// or http://.' },
        { status: 400 }
      );
    }
    next.liveJoinUrl = patch.liveJoinUrl.trim();
  }
  if (typeof patch.whatsappCommunityUrl === 'string' && patch.whatsappCommunityUrl.trim().length > 0) {
    if (!isSafeHttpUrl(patch.whatsappCommunityUrl)) {
      return NextResponse.json(
        { error: 'Community URL must start with https:// or http://.' },
        { status: 400 }
      );
    }
    next.whatsappCommunityUrl = patch.whatsappCommunityUrl.trim();
  }
  if (typeof patch.showJoiningLink === 'boolean') {
    next.showJoiningLink = patch.showJoiningLink;
  }
  if (typeof patch.countdownDeadlineIso === 'string' && !Number.isNaN(Date.parse(patch.countdownDeadlineIso))) {
    next.countdownDeadlineIso = new Date(patch.countdownDeadlineIso).toISOString();
  }
  if (patch.offerStatus && VALID_OFFER_STATUSES.includes(patch.offerStatus)) {
    next.offerStatus = patch.offerStatus;
  }
  if (typeof patch.expiredMessage === 'string') {
    next.expiredMessage = patch.expiredMessage.trim().slice(0, 260);
  }
  next.nextSessionDate = next.sundayDate;

  store.webinarConfig = next;
  saveStore();
  return NextResponse.json({ webinarConfig: store.webinarConfig });
}
