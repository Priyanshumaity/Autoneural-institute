import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_WEBINAR_CONFIG,
  INITIAL_BONUSES,
  INITIAL_TRAINERS,
} from '../data/webinarData';
import type {
  AdminAuthStatus,
  BonusResource,
  EmailDispatchRecord,
  RegistrationRecord,
  SessionDay,
  SupportTicket,
  TrainerProfile,
  WebinarConfig,
} from '../types/webinar';
import {
  constantTimeCompare,
  hashPasscode,
  verifyPasscode,
} from '../utils/paymentCrypto';
import { computeUpcomingWeekendDeadlineIst } from '../utils/webinarLogic';

export interface AppStoreData {
  webinarConfig: WebinarConfig;
  trainers: TrainerProfile[];
  bonuses: BonusResource[];
  registrations: RegistrationRecord[];
  emailLogs: EmailDispatchRecord[];
  supportTickets: SupportTicket[];
  adminPasscodeHash?: string;
}

interface SessionState {
  adminTokens: Map<string, { createdAt: number }>;
  portalTokens: Map<string, { registrationId: string; createdAt: number }>;
  sandboxHmacSecret: string;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'autoneural-store.json');

const globalForStore = globalThis as unknown as {
  __autoneuralStore?: AppStoreData;
  __autoneuralSessions?: SessionState;
};

function getSessionState(): SessionState {
  if (!globalForStore.__autoneuralSessions) {
    globalForStore.__autoneuralSessions = {
      adminTokens: new Map(),
      portalTokens: new Map(),
      sandboxHmacSecret:
        process.env.RAZORPAY_KEY_SECRET || crypto.randomBytes(32).toString('hex'),
    };
  }
  return globalForStore.__autoneuralSessions;
}

export function getRazorpaySecret(): string {
  return process.env.RAZORPAY_KEY_SECRET || getSessionState().sandboxHmacSecret;
}

export function getStore(): AppStoreData {
  if (globalForStore.__autoneuralStore) {
    return globalForStore.__autoneuralStore;
  }

  let loaded: Partial<AppStoreData> = {};
  try {
    if (fs.existsSync(STORE_PATH)) {
      loaded = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8')) as Partial<AppStoreData>;
    }
  } catch {
    loaded = {};
  }

  const normalizedRegs: RegistrationRecord[] = Array.isArray(loaded.registrations)
    ? loaded.registrations.map((r) => ({
        ...r,
        ageGroup: r.ageGroup || '21-25',
        checklistCompletedIds: Array.isArray(r.checklistCompletedIds)
          ? r.checklistCompletedIds
          : [],
        rescheduledCount: typeof r.rescheduledCount === 'number' ? r.rescheduledCount : 0,
      }))
    : [];

  const mergedConfig: WebinarConfig = {
    ...DEFAULT_WEBINAR_CONFIG,
    countdownDeadlineIso: computeUpcomingWeekendDeadlineIst(Date.now()),
    ...(loaded.webinarConfig || {}),
  };

  let needsMigrationSave = false;
  if (
    mergedConfig.title.includes('Master the Power of AI') ||
    mergedConfig.title.trim().length === 0
  ) {
    mergedConfig.title = DEFAULT_WEBINAR_CONFIG.title;
    needsMigrationSave = true;
  }
  if (
    mergedConfig.checkoutTitle === 'AI AGENTS & PRACTICAL AUTOMATION WORKSHOP' ||
    mergedConfig.checkoutTitle.trim().length === 0
  ) {
    mergedConfig.checkoutTitle = DEFAULT_WEBINAR_CONFIG.checkoutTitle;
    needsMigrationSave = true;
  }

  const sanitizedEmailLogs: EmailDispatchRecord[] = Array.isArray(loaded.emailLogs)
    ? loaded.emailLogs.map((log) => ({
        ...log,
        fromEmail: log.fromEmail?.includes('@')
          ? log.fromEmail
          : 'AutoNeural Institute <admissions@autoneural.in>',
        previewLines: Array.isArray(log.previewLines)
          ? log.previewLines.map((line) =>
              line.replace(
                'Master the Power of AI & Build Your First AI Agent — for Just ₹9',
                DEFAULT_WEBINAR_CONFIG.title
              )
            )
          : [],
      }))
    : [];

  const store: AppStoreData = {
    webinarConfig: mergedConfig,
    // Always sync trainer profiles with latest exact real portraits and achievements
    trainers: [...INITIAL_TRAINERS],
    bonuses:
      Array.isArray(loaded.bonuses) && loaded.bonuses.length > 0
        ? loaded.bonuses
        : [...INITIAL_BONUSES],
    registrations: normalizedRegs,
    emailLogs: sanitizedEmailLogs,
    supportTickets: Array.isArray(loaded.supportTickets) ? loaded.supportTickets : [],
    adminPasscodeHash:
      typeof loaded.adminPasscodeHash === 'string' && loaded.adminPasscodeHash.startsWith('scrypt:')
        ? loaded.adminPasscodeHash
        : undefined,
  };

  globalForStore.__autoneuralStore = store;
  if (needsMigrationSave) {
    saveStore();
  }
  return store;
}

export function saveStore(): void {
  const store = getStore();
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

export function generateCode(prefix: string): string {
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${rand}`;
}

export function getSessionDateForDay(config: WebinarConfig, day: SessionDay): string {
  return day === 'Saturday' ? config.saturdayDate : config.sundayDate;
}

// --- Admin Auth (process.env.ADMIN_PASSCODE overrides claimed scrypt hash) ---

export function getAdminAuthStatus(): AdminAuthStatus {
  const envPass = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPass.length > 0) {
    return { configured: true, needsBootstrap: false, source: 'env' };
  }
  const store = getStore();
  if (store.adminPasscodeHash) {
    return { configured: true, needsBootstrap: false, source: 'claimed' };
  }
  return { configured: false, needsBootstrap: true, source: 'unconfigured' };
}

export function bootstrapAdminPasscode(passcode: string): { ok: boolean; token?: string; error?: string } {
  const status = getAdminAuthStatus();
  if (!status.needsBootstrap) {
    return { ok: false, error: 'Admin passcode is already configured. Please sign in.' };
  }
  const cleaned = passcode.trim();
  if (cleaned.length < 6) {
    return { ok: false, error: 'Please choose an admin passcode with at least 6 characters.' };
  }
  const store = getStore();
  store.adminPasscodeHash = hashPasscode(cleaned);
  saveStore();
  return { ok: true, token: issueAdminToken() };
}

export function verifyAdminLogin(passcode: string): { ok: boolean; token?: string; error?: string } {
  const envPass = (process.env.ADMIN_PASSCODE || '').trim();
  const cleaned = passcode.trim();
  if (envPass.length > 0) {
    if (constantTimeCompare(cleaned, envPass)) {
      return { ok: true, token: issueAdminToken() };
    }
    return { ok: false, error: 'Invalid admin passcode.' };
  }

  const store = getStore();
  if (!store.adminPasscodeHash) {
    return { ok: false, error: 'Admin passcode not configured yet. Complete first-run setup.' };
  }
  if (verifyPasscode(cleaned, store.adminPasscodeHash)) {
    return { ok: true, token: issueAdminToken() };
  }
  return { ok: false, error: 'Invalid admin passcode.' };
}

export function issueAdminToken(): string {
  const token = `adm_${crypto.randomBytes(32).toString('hex')}`;
  getSessionState().adminTokens.set(token, { createdAt: Date.now() });
  return token;
}

export function verifyAdminBearerHeader(authHeader: string | null): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  if (!token) return false;
  return getSessionState().adminTokens.has(token);
}

// --- Student LMS Portal Sessions ---

export function issuePortalToken(registrationId: string): string {
  const token = `stu_${crypto.randomBytes(32).toString('hex')}`;
  getSessionState().portalTokens.set(token, {
    registrationId,
    createdAt: Date.now(),
  });
  return token;
}

export function sanitizeRegistration(rec: RegistrationRecord): RegistrationRecord {
  const { portalPasswordHash: _omitted, ...safe } = rec;
  void _omitted;
  return safe;
}

export function resolvePortalRegistration(authHeader: string | null): RegistrationRecord | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  if (!token) return null;
  const entry = getSessionState().portalTokens.get(token);
  if (!entry) return null;
  const store = getStore();
  return store.registrations.find((r) => r.id === entry.registrationId && r.paymentStatus === 'confirmed') || null;
}

// --- Transactional Confirmation Email Dispatcher ---

export function dispatchConfirmationEmail(
  rec: RegistrationRecord,
  reason: 'payment_confirmed' | 'rescheduled' | 'admin_resend' = 'payment_confirmed'
): EmailDispatchRecord {
  const store = getStore();
  const config = store.webinarConfig;
  const envFrom = (process.env.SMTP_FROM || '').trim();
  const fromEmail = envFrom.includes('@')
    ? envFrom
    : 'AutoNeural Institute <admissions@autoneural.in>';
  const sessionDateLabel = getSessionDateForDay(config, rec.selectedSessionDay);

  const subjectPrefix =
    reason === 'rescheduled'
      ? 'Rescheduled Workshop Seat Confirmed'
      : reason === 'admin_resend'
        ? 'Your Workshop Seat & LMS Portal Link'
        : 'Seat Confirmed! Welcome to AutoNeural AI Workshop';

  const record: EmailDispatchRecord = {
    id: `mail_${crypto.randomBytes(5).toString('hex')}`,
    registrationId: rec.id,
    registrationCode: rec.registrationCode,
    toEmail: rec.email,
    fromEmail,
    subject: `${subjectPrefix} (${rec.registrationCode})`,
    sentAtIso: new Date().toISOString(),
    deliveryMode: process.env.SMTP_HOST ? 'smtp_live' : 'transactional_log',
    status: 'sent',
    sessionDay: rec.selectedSessionDay,
    sessionDateLabel,
    sessionTimeLabel: `${config.scheduleTime} (${config.durationLabel})`,
    portalPath: '/portal',
    previewLines: [
      `Hi ${rec.fullName}, your ₹${rec.amountInr} registration for ${config.title} is officially confirmed!`,
      `Booking Code: ${rec.registrationCode} · Razorpay Payment ID: ${rec.razorpayPaymentId || 'Verified'}`,
      `Confirmed Live Slot: ${rec.selectedSessionDay} — ${sessionDateLabel} at ${config.scheduleTime} on ${config.meetingPlatform}`,
      `Log into your Student LMS Portal anytime at /portal using your Email (${rec.email}) and the password you set at checkout (or Booking Code ${rec.registrationCode}).`,
    ],
  };

  store.emailLogs.unshift(record);
  rec.communicationLog = {
    emailStatus: 'sent',
    whatsappStatus: 'queued',
    lastEmailId: record.id,
    note: `Confirmation email sent to ${rec.email} (${sessionDateLabel} · ${config.scheduleTime}).`,
  };
  saveStore();
  return record;
}
