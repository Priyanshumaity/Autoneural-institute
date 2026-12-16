import type { WebinarConfig } from '../types/webinar';

export async function fetchPublicWebinarConfig(): Promise<Partial<WebinarConfig> | null> {
  // Server-backed bootstrap (/api/public/bootstrap) provides live synchronized config.
  return null;
}
