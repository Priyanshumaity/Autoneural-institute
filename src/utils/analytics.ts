const CONSENT_STORAGE_KEY = 'autoneural_tracking_consent_v1';

export function getTrackingConsent(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return raw === null ? true : raw === 'granted';
  } catch {
    return true;
  }
}

export function setTrackingConsent(granted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, granted ? 'granted' : 'denied');
  } catch {
    // Ignore storage restriction
  }
}

export function createDedupeEventId(prefix: string, seed: string): string {
  const clean = seed.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 28);
  return `${prefix}_${clean}_${Date.now()}`;
}

export function trackConversionEvent(
  eventName: string,
  payload: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;
  if (!getTrackingConsent()) return;

  const w = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  };

  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: eventName, ...payload });
  }
  if (typeof w.fbq === 'function') {
    try {
      w.fbq('trackCustom', eventName, payload);
    } catch {
      // Ignore third-party script error
    }
  }
  if (typeof w.gtag === 'function') {
    try {
      w.gtag('event', eventName, payload);
    } catch {
      // Ignore third-party script error
    }
  }
}
