export type AnalyticsEventName =
  | 'PageView'
  | 'ViewContent'
  | 'RegistrationFormStarted'
  | 'RegistrationSubmitted'
  | 'CheckoutInitiated'
  | 'PaymentSuccessful'
  | 'PaymentFailed';

interface TrackEventPayload {
  eventId?: string;
  value?: number;
  currency?: string;
  contentName?: string;
  section?: string;
  orderId?: string;
  reason?: string;
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

const dispatchedEventIds = new Set<string>();
const CONSENT_STORAGE_KEY = 'autoneural_tracking_consent';

export function getTrackingConsent(): boolean {
  if (typeof window === 'undefined') return true;
  const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  return stored === null ? true : stored === 'granted';
}

export function setTrackingConsent(granted: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CONSENT_STORAGE_KEY, granted ? 'granted' : 'denied');
}

export function createDedupeEventId(prefix: string, uniqueRef?: string): string {
  if (uniqueRef) return `${prefix}_${uniqueRef}`;
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function trackConversionEvent(
  eventName: AnalyticsEventName,
  payload: TrackEventPayload = {}
): void {
  if (typeof window === 'undefined') return;
  if (!getTrackingConsent()) return;

  const eventId = payload.eventId || createDedupeEventId(eventName);
  if (dispatchedEventIds.has(eventId)) {
    return;
  }
  dispatchedEventIds.add(eventId);

  const metaEventMap: Record<AnalyticsEventName, string> = {
    PageView: 'PageView',
    ViewContent: 'ViewContent',
    RegistrationFormStarted: 'InitiateCheckout',
    RegistrationSubmitted: 'Lead',
    CheckoutInitiated: 'InitiateCheckout',
    PaymentSuccessful: 'Purchase',
    PaymentFailed: 'PaymentFailed',
  };

  // Meta Pixel (if initialized via VITE_META_PIXEL_ID)
  if (typeof window.fbq === 'function') {
    const fbEvent = metaEventMap[eventName];
    window.fbq(
      'track',
      fbEvent,
      {
        value: payload.value ?? 9,
        currency: payload.currency ?? 'INR',
        content_name: payload.contentName ?? 'AutoNeural ₹9 AI Masterclass',
      },
      { eventID: eventId }
    );
  }

  // Google Analytics 4 / Google Ads (if initialized)
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      event_id: eventId,
      value: payload.value,
      currency: payload.currency ?? 'INR',
      section: payload.section,
      transaction_id: payload.orderId,
    });
  }

  // Google Tag Manager dataLayer
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      eventId,
      value: payload.value,
      currency: payload.currency ?? 'INR',
      section: payload.section,
      orderId: payload.orderId,
    });
  }

  // Server-side Meta Conversion API / Telemetry relay (non-blocking)
  fetch('/api/tracking/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventName,
      eventId,
      value: payload.value,
      currency: payload.currency ?? 'INR',
      section: payload.section,
      orderId: payload.orderId,
      pageUrl: window.location.href,
    }),
    keepalive: true,
  }).catch(() => {
    // Non-blocking analytics failure should never affect user flow
  });
}
