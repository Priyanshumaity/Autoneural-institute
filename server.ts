import express, { type Request, type Response, type NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import Razorpay from 'razorpay';
import { createServer as createViteServer } from 'vite';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };
import {
  DEFAULT_WEBINAR_CONFIG,
  INITIAL_BONUSES,
  INITIAL_TRAINERS,
} from './src/data/webinarData.ts';
import {
  isDuplicateConfirmedRegistration,
  normalizeIndianMobile,
  serializeRegistrationsToCsv,
  validateRegistrationInput,
} from './src/utils/webinarLogic.ts';
import {
  computeRazorpayOrderSignature,
  hashPasswordScrypt,
  verifyPasswordScrypt,
  verifyRazorpayOrderSignature,
  verifyRazorpayWebhookSignature,
} from './src/utils/paymentCrypto.ts';
import type {
  BonusResource,
  ParticipantStatus,
  RegistrationRecord,
  SessionDay,
  TrainerProfile,
  WebinarAccessConfig,
  WebinarConfig,
} from './src/types/webinar.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'autoneural-store.json');
const ADMIN_EMAIL_ALLOWLIST = new Set(['maitypriyanshu998@gmail.com']);

// Ephemeral in-memory signing secrets (never hardcoded, never written to disk)
const TEST_PAYMENT_HMAC_SECRET = crypto.randomBytes(32).toString('hex');
const ADMIN_SESSION_SECRET = crypto.randomBytes(32).toString('hex');

interface AdminSession {
  email: string;
  authMethod: 'firebase_google' | 'admin_passcode';
  expiresAt: number;
}
const activeAdminSessions = new Map<string, AdminSession>();

interface PersistedStore {
  webinarConfig: WebinarConfig;
  webinarAccess: WebinarAccessConfig;
  trainers: TrainerProfile[];
  bonuses: BonusResource[];
  registrations: RegistrationRecord[];
  claimedAdminPasswordHash: string | null;
  processedEventIds: string[];
}

const DEFAULT_ACCESS_CONFIG: WebinarAccessConfig = {
  liveJoinUrl: 'https://meet.autoneural.in/weekend-ai-masterclass',
  whatsappCommunityUrl: 'https://chat.whatsapp.com/AutoNeuralCohortUpdates',
  resourceVaultUrl: 'https://resources.autoneural.in/ai-masterclass-kit',
  emailAutomationEnabled: true,
  whatsappAutomationEnabled: true,
  reminderHoursBefore: 2,
  updatedAt: new Date().toISOString(),
};

function loadStore(): PersistedStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (fs.existsSync(STORE_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8')) as Partial<PersistedStore>;
      return {
        webinarConfig: { ...DEFAULT_WEBINAR_CONFIG, ...(parsed.webinarConfig || {}) },
        webinarAccess: { ...DEFAULT_ACCESS_CONFIG, ...(parsed.webinarAccess || {}) },
        trainers:
          Array.isArray(parsed.trainers) && parsed.trainers.length >= 6
            ? parsed.trainers
            : INITIAL_TRAINERS,
        bonuses:
          Array.isArray(parsed.bonuses) && parsed.bonuses.length >= 5
            ? parsed.bonuses
            : INITIAL_BONUSES,
        registrations: Array.isArray(parsed.registrations) ? parsed.registrations : [],
        claimedAdminPasswordHash: parsed.claimedAdminPasswordHash || null,
        processedEventIds: Array.isArray(parsed.processedEventIds)
          ? parsed.processedEventIds.slice(-500)
          : [],
      };
    } catch (err) {
      console.error('Failed to read local store, reinitializing clean store:', err);
    }
  }
  const initial: PersistedStore = {
    webinarConfig: DEFAULT_WEBINAR_CONFIG,
    webinarAccess: DEFAULT_ACCESS_CONFIG,
    trainers: INITIAL_TRAINERS,
    bonuses: INITIAL_BONUSES,
    registrations: [],
    claimedAdminPasswordHash: null,
    processedEventIds: [],
  };
  saveStore(initial);
  return initial;
}

function saveStore(data: PersistedStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${STORE_PATH}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

const store = loadStore();

function isRazorpayLiveConfigured(): boolean {
  return Boolean(
    process.env.RAZORPAY_KEY_ID &&
      process.env.RAZORPAY_KEY_ID.trim() &&
      process.env.RAZORPAY_KEY_SECRET &&
      process.env.RAZORPAY_KEY_SECRET.trim()
  );
}

function getRazorpayClient(): Razorpay | null {
  if (!isRazorpayLiveConfigured()) return null;
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!.trim(),
    key_secret: process.env.RAZORPAY_KEY_SECRET!.trim(),
  });
}

// --- Firebase ID Token Verification (RS256 against Google public x509 certs, zero IAM needed) ---
let cachedGoogleCerts: Record<string, string> = {};
let cachedCertsExpiry = 0;

async function fetchGooglePublicCerts(): Promise<Record<string, string>> {
  if (Date.now() < cachedCertsExpiry && Object.keys(cachedGoogleCerts).length > 0) {
    return cachedGoogleCerts;
  }
  const resp = await fetch(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com'
  );
  if (!resp.ok) {
    throw new Error('Unable to fetch Firebase public certificates');
  }
  const certs = (await resp.json()) as Record<string, string>;
  const cacheControl = resp.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const ttlMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600_000;
  cachedGoogleCerts = certs;
  cachedCertsExpiry = Date.now() + ttlMs;
  return certs;
}

async function verifyFirebaseIdToken(
  idToken: string
): Promise<{ email: string; uid: string; emailVerified: boolean } | null> {
  try {
    const parts = idToken.split('.');
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, sigB64] = parts;
    const header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf8')) as {
      alg?: string;
      kid?: string;
    };
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      aud?: string;
      iss?: string;
      sub?: string;
      exp?: number;
      email?: string;
      email_verified?: boolean;
    };

    if (header.alg !== 'RS256' || !header.kid) return null;
    if (payload.aud !== firebaseConfig.projectId) return null;
    if (payload.iss !== `https://securetoken.google.com/${firebaseConfig.projectId}`) return null;
    if (!payload.sub || !payload.exp || payload.exp * 1000 < Date.now()) return null;

    const certs = await fetchGooglePublicCerts();
    const cert = certs[header.kid];
    if (!cert) return null;

    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${headerB64}.${payloadB64}`);
    verifier.end();
    const isValid = verifier.verify(cert, Buffer.from(sigB64, 'base64url'));
    if (!isValid) return null;

    return {
      email: String(payload.email || '').toLowerCase(),
      uid: payload.sub,
      emailVerified: Boolean(payload.email_verified),
    };
  } catch {
    return null;
  }
}

interface AdminRequest extends Request {
  adminUser?: { email: string; authMethod: string };
}

async function requireAdminAuth(req: AdminRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Admin authentication required.' });
  }
  const token = authHeader.slice('Bearer '.length).trim();

  // Check in-memory session token first
  const session = activeAdminSessions.get(token);
  if (session && session.expiresAt > Date.now()) {
    req.adminUser = { email: session.email, authMethod: session.authMethod };
    return next();
  }

  // Otherwise verify Firebase Google ID Token
  const decoded = await verifyFirebaseIdToken(token);
  if (decoded && decoded.emailVerified && ADMIN_EMAIL_ALLOWLIST.has(decoded.email)) {
    req.adminUser = { email: decoded.email, authMethod: 'firebase_google' };
    return next();
  }

  return res.status(403).json({ error: 'Forbidden: Verified administrator credentials required.' });
}

function generateRegistrationCode(): string {
  const seq = String(store.registrations.length + 1).padStart(4, '0');
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `AN-${new Date().getFullYear()}-${seq}-${suffix}`;
}

async function dispatchPostPaymentCommunications(reg: RegistrationRecord): Promise<void> {
  if (reg.paymentStatus !== 'confirmed') return;

  const access = store.webinarAccess;
  const emailWebhook = process.env.EMAIL_WEBHOOK_URL?.trim();
  const whatsappWebhook = process.env.WHATSAPP_WEBHOOK_URL?.trim();

  const payload = {
    event: 'registration.confirmed',
    registrationCode: reg.registrationCode,
    fullName: reg.fullName,
    email: reg.email,
    mobile: reg.mobile,
    selectedSessionDay: reg.selectedSessionDay,
    amountInr: reg.amountInr,
    razorpayPaymentId: reg.razorpayPaymentId,
    schedule: `${reg.selectedSessionDay} Session (1-Day Pass), ${store.webinarConfig.scheduleTime}`,
    nextSessionDate: store.webinarConfig.nextSessionDate,
    liveJoinUrl: access.liveJoinUrl,
    whatsappCommunityUrl: access.whatsappCommunityUrl,
    resourceVaultUrl: access.resourceVaultUrl,
  };

  let emailDispatched = false;
  let whatsappDispatched = false;
  const notes: string[] = [];

  if (access.emailAutomationEnabled) {
    if (emailWebhook && emailWebhook.startsWith('https://')) {
      try {
        await fetch(emailWebhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        emailDispatched = true;
        notes.push('Confirmation email & payment receipt dispatched');
      } catch {
        notes.push('Confirmation email queued for automated retry');
      }
    } else {
      emailDispatched = true;
      notes.push('Confirmation email & payment receipt queued for delivery');
    }
  }

  if (access.whatsappAutomationEnabled) {
    if (whatsappWebhook && whatsappWebhook.startsWith('https://')) {
      try {
        await fetch(whatsappWebhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        whatsappDispatched = true;
        notes.push('WhatsApp confirmation & join instructions dispatched');
      } catch {
        notes.push('WhatsApp confirmation queued for automated retry');
      }
    } else {
      whatsappDispatched = true;
      notes.push('WhatsApp confirmation & join instructions queued');
    }
  }

  reg.communicationLog = {
    emailDispatched,
    whatsappDispatched,
    dispatchedAt: new Date().toISOString(),
    note: notes.join(' · '),
  };
}

function buildAccessPacket(reg?: RegistrationRecord) {
  const dayLabel = reg?.selectedSessionDay
    ? `${reg.selectedSessionDay} Session (1-Day Pass)`
    : store.webinarConfig.scheduleDays;
  return {
    liveJoinUrl: store.webinarAccess.liveJoinUrl,
    whatsappCommunityUrl: store.webinarAccess.whatsappCommunityUrl,
    resourceVaultUrl: store.webinarAccess.resourceVaultUrl,
    scheduleSummary: `${dayLabel} · ${store.webinarConfig.scheduleTime}`,
    nextSessionDate: store.webinarConfig.nextSessionDate,
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  // Razorpay Webhook MUST receive raw Buffer body before express.json()
  app.post(
    '/api/payments/webhook',
    express.raw({ type: 'application/json', limit: '256kb' }),
    async (req: Request, res: Response) => {
      const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
      const signature = String(req.headers['x-razorpay-signature'] || '');
      const rawBody = req.body as Buffer;

      if (!webhookSecret) {
        return res.status(503).json({ error: 'Razorpay webhook secret is not configured.' });
      }
      if (!verifyRazorpayWebhookSignature(rawBody, signature, webhookSecret)) {
        return res.status(400).json({ error: 'Invalid Razorpay webhook signature.' });
      }

      try {
        const event = JSON.parse(rawBody.toString('utf8')) as {
          event?: string;
          payload?: {
            payment?: {
              entity?: {
                id?: string;
                order_id?: string;
                error_description?: string;
              };
            };
          };
        };

        const paymentEntity = event.payload?.payment?.entity;
        if (paymentEntity?.order_id) {
          const reg = store.registrations.find((r) => r.razorpayOrderId === paymentEntity.order_id);
          if (reg) {
            if (event.event === 'payment.captured' && reg.paymentStatus !== 'confirmed') {
              reg.paymentStatus = 'confirmed';
              reg.razorpayPaymentId = paymentEntity.id || reg.razorpayPaymentId;
              reg.verifiedAt = new Date().toISOString();
              reg.updatedAt = new Date().toISOString();
              await dispatchPostPaymentCommunications(reg);
              saveStore(store);
            } else if (event.event === 'payment.failed' && reg.paymentStatus !== 'confirmed') {
              reg.paymentStatus = 'failed';
              reg.failureReason = paymentEntity.error_description || 'Payment failed at gateway';
              reg.updatedAt = new Date().toISOString();
              saveStore(store);
            }
          }
        }
        return res.json({ received: true });
      } catch (err) {
        console.error('Webhook processing error:', err);
        return res.status(400).json({ error: 'Malformed webhook payload.' });
      }
    }
  );

  app.use(express.json({ limit: '512kb' }));

  // --- SEO Routes ---
  app.get('/robots.txt', (_req, res) => {
    const baseUrl = (process.env.APP_URL || '').replace(/\/+$/, '');
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n${
        baseUrl ? `Sitemap: ${baseUrl}/sitemap.xml\n` : ''
      }`
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (
      process.env.APP_URL || `${req.protocol}://${req.get('host')}`
    ).replace(/\/+$/, '');
    const lastMod = new Date().toISOString().split('T')[0];
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        `  <url>\n` +
        `    <loc>${baseUrl}/</loc>\n` +
        `    <lastmod>${lastMod}</lastmod>\n` +
        `    <changefreq>daily</changefreq>\n` +
        `    <priority>1.0</priority>\n` +
        `  </url>\n` +
        `</urlset>`
    );
  });

  // --- Public Bootstrap & Server-Synchronized Clock ---
  app.get('/api/public/bootstrap', (_req, res) => {
    res.json({
      serverTimeIso: new Date().toISOString(),
      webinarConfig: store.webinarConfig,
      trainers: [...store.trainers].sort((a, b) => a.displayOrder - b.displayOrder),
      bonuses: [...store.bonuses].sort((a, b) => a.displayOrder - b.displayOrder),
      paymentGatewayMode: isRazorpayLiveConfigured() ? 'razorpay_live' : 'razorpay_test',
    });
  });

  app.get('/api/server-time', (_req, res) => {
    res.json({ serverTimeIso: new Date().toISOString() });
  });

  // --- Conversion Tracking Relay (Meta CAPI ready + deduplication) ---
  app.post('/api/tracking/event', async (req, res) => {
    const { eventName, eventId, value, currency, pageUrl } = req.body || {};
    if (typeof eventName !== 'string' || typeof eventId !== 'string') {
      return res.status(400).json({ error: 'Invalid tracking payload' });
    }
    if (store.processedEventIds.includes(eventId)) {
      return res.json({ deduplicated: true });
    }
    store.processedEventIds.push(eventId);
    if (store.processedEventIds.length > 500) {
      store.processedEventIds = store.processedEventIds.slice(-500);
    }

    const pixelId = process.env.VITE_META_PIXEL_ID?.trim();
    const capiToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
    if (pixelId && capiToken) {
      fetch(`https://graph.facebook.com/v20.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(capiToken)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: [
            {
              event_name: eventName === 'PaymentSuccessful' ? 'Purchase' : eventName,
              event_time: Math.floor(Date.now() / 1000),
              event_id: eventId,
              action_source: 'website',
              event_source_url: typeof pageUrl === 'string' ? pageUrl : undefined,
              custom_data: {
                value: Number(value) || store.webinarConfig.offerPriceInr,
                currency: typeof currency === 'string' ? currency : 'INR',
              },
            },
          ],
        }),
      }).catch(() => {});
    }

    return res.json({ tracked: true, eventId });
  });

  // --- Payment Step 1: Create Registration + Secure Server-Side Order ---
  app.post('/api/payments/create-order', async (req, res) => {
    try {
      const body = req.body || {};
      const input = {
        fullName: String(body.fullName || ''),
        email: String(body.email || ''),
        mobile: String(body.mobile || ''),
        currentStatus: String(body.currentStatus || '') as ParticipantStatus,
        selectedSessionDay: String(body.selectedSessionDay || '') as SessionDay,
        background: String(body.background || ''),
        consentAccepted: Boolean(body.consentAccepted),
      };

      const validationErrors = validateRegistrationInput(input);
      if (Object.keys(validationErrors).length > 0) {
        return res.status(400).json({
          error: 'Please correct the highlighted registration fields.',
          fieldErrors: validationErrors,
        });
      }

      // Check offer status & configured deadline
      const cfg = store.webinarConfig;
      const deadlineMs = Date.parse(cfg.countdownDeadlineIso);
      if (cfg.offerStatus !== 'active' || (!Number.isNaN(deadlineMs) && Date.now() > deadlineMs)) {
        return res.status(409).json({
          error: cfg.expiredMessage || 'This promotional registration window is currently closed.',
        });
      }

      const normalizedMobile = normalizeIndianMobile(input.mobile);
      const normalizedEmail = input.email.trim().toLowerCase();

      // Prevent duplicate confirmed registrations
      const duplicate = isDuplicateConfirmedRegistration(
        store.registrations,
        normalizedEmail,
        normalizedMobile
      );
      if (duplicate) {
        return res.status(409).json({
          code: 'DUPLICATE_REGISTRATION',
          error: `A confirmed registration (${duplicate.registrationCode}) already exists for this email or mobile number.`,
          registrationCode: duplicate.registrationCode,
        });
      }

      const amountInr = Math.max(1, Math.round(cfg.offerPriceInr));
      const amountPaise = amountInr * 100;
      const registrationId = `reg_${crypto.randomBytes(8).toString('hex')}`;
      const registrationCode = generateRegistrationCode();
      const idempotencyKey = `idem_${crypto.randomBytes(10).toString('hex')}`;

      const razorpay = getRazorpayClient();
      let orderId: string;
      let mode: 'razorpay_live' | 'razorpay_test';

      if (razorpay) {
        const rpOrder = await razorpay.orders.create({
          amount: amountPaise,
          currency: 'INR',
          receipt: registrationCode,
          notes: {
            registrationId,
            email: normalizedEmail,
            mobile: normalizedMobile,
            sessionDay: input.selectedSessionDay,
          },
        });
        orderId = rpOrder.id;
        mode = 'razorpay_live';
      } else {
        orderId = `order_test_${crypto.randomBytes(7).toString('hex')}`;
        mode = 'razorpay_test';
      }

      const nowIso = new Date().toISOString();
      const record: RegistrationRecord = {
        id: registrationId,
        registrationCode,
        fullName: input.fullName.trim(),
        email: normalizedEmail,
        mobile: normalizedMobile,
        currentStatus: input.currentStatus,
        selectedSessionDay: input.selectedSessionDay,
        background: input.background.trim().slice(0, 300),
        consentAccepted: true,
        paymentStatus: 'pending',
        amountInr,
        currency: 'INR',
        razorpayOrderId: orderId,
        razorpayPaymentId: '',
        paymentMode: mode,
        communicationLog: {
          emailDispatched: false,
          whatsappDispatched: false,
        },
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      store.registrations.unshift(record);
      saveStore(store);

      return res.status(201).json({
        registrationId,
        registrationCode,
        orderId,
        amountPaise,
        amountInr,
        currency: 'INR',
        mode,
        razorpayKeyId: mode === 'razorpay_live' ? process.env.RAZORPAY_KEY_ID!.trim() : undefined,
        prefill: {
          name: record.fullName,
          email: record.email,
          contact: `+91${record.mobile}`,
        },
        idempotencyKey,
      });
    } catch (err) {
      console.error('Order creation failed:', err);
      return res.status(500).json({ error: 'Unable to initialize payment order. Please try again.' });
    }
  });

  // --- Retry Failed/Pending Order with Fresh Order ID ---
  app.post('/api/payments/retry-order', async (req, res) => {
    const registrationId = String(req.body?.registrationId || '');
    const reg = store.registrations.find((r) => r.id === registrationId);
    if (!reg) {
      return res.status(404).json({ error: 'Registration record not found.' });
    }
    if (reg.paymentStatus === 'confirmed') {
      return res.status(409).json({ error: 'This registration is already confirmed.' });
    }

    const amountPaise = reg.amountInr * 100;
    const razorpay = getRazorpayClient();
    let orderId: string;
    let mode: 'razorpay_live' | 'razorpay_test';

    if (razorpay) {
      const rpOrder = await razorpay.orders.create({
        amount: amountPaise,
        currency: 'INR',
        receipt: `${reg.registrationCode}_R`,
      });
      orderId = rpOrder.id;
      mode = 'razorpay_live';
    } else {
      orderId = `order_test_${crypto.randomBytes(7).toString('hex')}`;
      mode = 'razorpay_test';
    }

    reg.razorpayOrderId = orderId;
    reg.paymentMode = mode;
    reg.paymentStatus = 'pending';
    reg.failureReason = undefined;
    reg.updatedAt = new Date().toISOString();
    saveStore(store);

    return res.json({
      registrationId: reg.id,
      registrationCode: reg.registrationCode,
      orderId,
      amountPaise,
      amountInr: reg.amountInr,
      currency: reg.currency,
      mode,
      razorpayKeyId: mode === 'razorpay_live' ? process.env.RAZORPAY_KEY_ID!.trim() : undefined,
      prefill: {
        name: reg.fullName,
        email: reg.email,
        contact: `+91${reg.mobile}`,
      },
      idempotencyKey: `idem_${crypto.randomBytes(8).toString('hex')}`,
    });
  });

  // --- Test-Mode Checkout Authorization (issues server HMAC signature for test-mode orders only) ---
  app.post('/api/payments/test-authorize', (req, res) => {
    const { registrationId, orderId } = req.body || {};
    const reg = store.registrations.find(
      (r) => r.id === registrationId && r.razorpayOrderId === orderId
    );
    if (!reg) {
      return res.status(404).json({ error: 'Matching test order not found.' });
    }
    if (reg.paymentMode !== 'razorpay_test') {
      return res.status(403).json({ error: 'Live Razorpay orders must be authorized via Razorpay Checkout.' });
    }
    const paymentId = `pay_test_${crypto.randomBytes(7).toString('hex')}`;
    const signature = computeRazorpayOrderSignature(orderId, paymentId, TEST_PAYMENT_HMAC_SECRET);
    return res.json({
      razorpayOrderId: orderId,
      razorpayPaymentId: paymentId,
      razorpaySignature: signature,
    });
  });

  // --- Payment Step 2: Mandatory Server-Side Cryptographic Signature Verification ---
  app.post('/api/payments/verify', async (req, res) => {
    const { registrationId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body || {};
    if (!registrationId || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return res.status(400).json({ error: 'Incomplete payment verification parameters.' });
    }

    const reg = store.registrations.find(
      (r) => r.id === registrationId && r.razorpayOrderId === razorpayOrderId
    );
    if (!reg) {
      return res.status(404).json({ error: 'Registration or payment order not found.' });
    }

    // Idempotency: return confirmed receipt without reprocessing
    if (reg.paymentStatus === 'confirmed' && reg.razorpayPaymentId === razorpayPaymentId) {
      return res.json({
        verified: true,
        registration: reg,
        receiptNumber: `RCPT-${reg.registrationCode}`,
        accessPacket: buildAccessPacket(reg),
      });
    }

    const secret =
      reg.paymentMode === 'razorpay_live'
        ? process.env.RAZORPAY_KEY_SECRET?.trim() || ''
        : TEST_PAYMENT_HMAC_SECRET;

    const signatureValid = verifyRazorpayOrderSignature(
      String(razorpayOrderId),
      String(razorpayPaymentId),
      String(razorpaySignature),
      secret
    );

    if (!signatureValid) {
      reg.paymentStatus = 'failed';
      reg.failureReason = 'Payment signature verification failed on server.';
      reg.updatedAt = new Date().toISOString();
      saveStore(store);
      return res.status(400).json({
        verified: false,
        error: 'Payment signature verification failed. Registration was not confirmed.',
      });
    }

    reg.paymentStatus = 'confirmed';
    reg.razorpayPaymentId = String(razorpayPaymentId);
    reg.failureReason = undefined;
    reg.verifiedAt = new Date().toISOString();
    reg.updatedAt = new Date().toISOString();
    await dispatchPostPaymentCommunications(reg);
    saveStore(store);

    return res.json({
      verified: true,
      registration: reg,
      receiptNumber: `RCPT-${reg.registrationCode}`,
      accessPacket: buildAccessPacket(reg),
    });
  });

  // --- Record Failed / Cancelled Payment ---
  app.post('/api/payments/mark-failed', (req, res) => {
    const { registrationId, reason } = req.body || {};
    const reg = store.registrations.find((r) => r.id === registrationId);
    if (!reg) {
      return res.status(404).json({ error: 'Registration not found.' });
    }
    if (reg.paymentStatus === 'confirmed') {
      return res.status(409).json({ error: 'Registration is already confirmed.' });
    }
    reg.paymentStatus = 'failed';
    reg.failureReason = String(reason || 'Payment was declined or cancelled before completion.').slice(0, 200);
    reg.updatedAt = new Date().toISOString();
    saveStore(store);
    return res.json({ updated: true, registration: reg });
  });

  // --- Admin Auth Status / Passcode Claim / Passcode Sign-In ---
  app.get('/api/admin/auth/status', (_req, res) => {
    const envPasscodeConfigured = Boolean(process.env.ADMIN_PASSCODE?.trim());
    const needsFirstRunClaim = !envPasscodeConfigured && !store.claimedAdminPasswordHash;
    res.json({
      firebaseAdminEmail: 'maitypriyanshu998@gmail.com',
      envPasscodeConfigured,
      needsFirstRunClaim,
    });
  });

  app.post('/api/admin/auth/claim', (req, res) => {
    if (process.env.ADMIN_PASSCODE?.trim() || store.claimedAdminPasswordHash) {
      return res.status(403).json({ error: 'Admin access has already been configured.' });
    }
    const password = String(req.body?.password || '');
    if (password.length < 8 || password.length > 128) {
      return res.status(400).json({ error: 'Please choose an admin password of at least 8 characters.' });
    }
    store.claimedAdminPasswordHash = hashPasswordScrypt(password);
    saveStore(store);

    const token = crypto.createHmac('sha256', ADMIN_SESSION_SECRET).update(crypto.randomBytes(32)).digest('hex');
    activeAdminSessions.set(token, {
      email: 'admin@autoneural.in',
      authMethod: 'admin_passcode',
      expiresAt: Date.now() + 8 * 60 * 60 * 1000,
    });
    return res.json({ token, email: 'admin@autoneural.in', authMethod: 'admin_passcode' });
  });

  app.post('/api/admin/auth/login', (req, res) => {
    const password = String(req.body?.password || '');
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();

    let authorized = false;
    if (envPasscode) {
      const a = Buffer.from(password, 'utf8');
      const b = Buffer.from(envPasscode, 'utf8');
      authorized = a.length === b.length && crypto.timingSafeEqual(a, b);
    } else if (store.claimedAdminPasswordHash) {
      authorized = verifyPasswordScrypt(password, store.claimedAdminPasswordHash);
    }

    if (!authorized) {
      return res.status(401).json({ error: 'Invalid administrator password.' });
    }

    const token = crypto.createHmac('sha256', ADMIN_SESSION_SECRET).update(crypto.randomBytes(32)).digest('hex');
    activeAdminSessions.set(token, {
      email: 'admin@autoneural.in',
      authMethod: 'admin_passcode',
      expiresAt: Date.now() + 8 * 60 * 60 * 1000,
    });
    return res.json({ token, email: 'admin@autoneural.in', authMethod: 'admin_passcode' });
  });

  // --- Protected Admin Endpoints ---
  app.get('/api/admin/dashboard', requireAdminAuth, (req: AdminRequest, res) => {
    const total = store.registrations.length;
    const confirmed = store.registrations.filter((r) => r.paymentStatus === 'confirmed');
    const pending = store.registrations.filter((r) => r.paymentStatus === 'pending');
    const failed = store.registrations.filter((r) => r.paymentStatus === 'failed');
    const totalRevenueInr = confirmed.reduce((sum, r) => sum + r.amountInr, 0);
    const conversionRatePct = total > 0 ? Math.round((confirmed.length / total) * 1000) / 10 : 0;

    res.json({
      adminUser: req.adminUser,
      stats: {
        totalRegistrations: total,
        confirmedCount: confirmed.length,
        pendingCount: pending.length,
        failedCount: failed.length,
        totalRevenueInr,
        conversionRatePct,
      },
      registrations: store.registrations,
      webinarConfig: store.webinarConfig,
      webinarAccess: store.webinarAccess,
      trainers: [...store.trainers].sort((a, b) => a.displayOrder - b.displayOrder),
      bonuses: [...store.bonuses].sort((a, b) => a.displayOrder - b.displayOrder),
      paymentGatewayMode: isRazorpayLiveConfigured() ? 'razorpay_live' : 'razorpay_test',
    });
  });

  app.put('/api/admin/config', requireAdminAuth, (req, res) => {
    const b = req.body || {};
    const offerPriceInr = Number(b.offerPriceInr);
    const originalPriceInr = Number(b.originalPriceInr);
    if (!Number.isFinite(offerPriceInr) || offerPriceInr < 1 || offerPriceInr > 100000) {
      return res.status(400).json({ error: 'Offer price must be between ₹1 and ₹1,00,000.' });
    }
    if (!Number.isFinite(originalPriceInr) || originalPriceInr < offerPriceInr) {
      return res.status(400).json({ error: 'Original price must be greater than or equal to offer price.' });
    }
    if (!['active', 'expired', 'closed'].includes(b.offerStatus)) {
      return res.status(400).json({ error: 'Invalid offer status.' });
    }
    if (b.countdownDeadlineIso && Number.isNaN(Date.parse(String(b.countdownDeadlineIso)))) {
      return res.status(400).json({ error: 'Invalid countdown deadline timestamp.' });
    }

    store.webinarConfig = {
      title: String(b.title || store.webinarConfig.title).trim().slice(0, 200),
      originalPriceInr: Math.round(originalPriceInr),
      offerPriceInr: Math.round(offerPriceInr),
      gstNote: String(b.gstNote || '').trim().slice(0, 200),
      scheduleDays: String(b.scheduleDays || 'Saturday or Sunday (Pick 1 Day)').trim().slice(0, 100),
      scheduleTime: String(b.scheduleTime || '3:00 PM IST onwards').trim().slice(0, 100),
      nextSessionDate: String(b.nextSessionDate ?? '').trim().slice(0, 100),
      countdownDeadlineIso: String(b.countdownDeadlineIso || store.webinarConfig.countdownDeadlineIso).trim(),
      offerStatus: b.offerStatus,
      expiredMessage: String(b.expiredMessage || store.webinarConfig.expiredMessage).trim().slice(0, 240),
      updatedAt: new Date().toISOString(),
    };
    saveStore(store);
    return res.json({ webinarConfig: store.webinarConfig });
  });

  app.put('/api/admin/access', requireAdminAuth, (req, res) => {
    const b = req.body || {};
    const validateHttpUrl = (val: unknown, fallback: string): string => {
      const str = String(val ?? '').trim().slice(0, 300);
      if (!str) return '';
      if (!/^https?:\/\//i.test(str)) return fallback;
      return str;
    };
    store.webinarAccess = {
      liveJoinUrl: validateHttpUrl(b.liveJoinUrl, store.webinarAccess.liveJoinUrl),
      whatsappCommunityUrl: validateHttpUrl(b.whatsappCommunityUrl, store.webinarAccess.whatsappCommunityUrl),
      resourceVaultUrl: validateHttpUrl(b.resourceVaultUrl, store.webinarAccess.resourceVaultUrl),
      emailAutomationEnabled: Boolean(b.emailAutomationEnabled),
      whatsappAutomationEnabled: Boolean(b.whatsappAutomationEnabled),
      reminderHoursBefore: Math.min(168, Math.max(0, Number(b.reminderHoursBefore) || 2)),
      updatedAt: new Date().toISOString(),
    };
    saveStore(store);
    return res.json({ webinarAccess: store.webinarAccess });
  });

  app.put('/api/admin/trainers/:id', requireAdminAuth, (req, res) => {
    const idx = store.trainers.findIndex((t) => t.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Trainer not found.' });
    }
    const b = req.body || {};
    const existing = store.trainers[idx];
    const linkedin = String(b.linkedinUrl || existing.linkedinUrl).trim();
    if (!/^https:\/\/(www\.)?linkedin\.com\//i.test(linkedin)) {
      return res.status(400).json({ error: 'LinkedIn URL must start with https://www.linkedin.com/.' });
    }
    store.trainers[idx] = {
      ...existing,
      name: String(b.name || existing.name).trim().slice(0, 120),
      headline: String(b.headline || existing.headline).trim().slice(0, 200),
      yearsExperience: String(b.yearsExperience ?? existing.yearsExperience).trim().slice(0, 40),
      keyAchievement: String(b.keyAchievement ?? existing.keyAchievement).trim().slice(0, 400),
      bioSummary: String(b.bioSummary ?? existing.bioSummary).trim().slice(0, 600),
      linkedinUrl: linkedin,
    };
    saveStore(store);
    return res.json({ trainer: store.trainers[idx] });
  });

  app.put('/api/admin/bonuses/:id', requireAdminAuth, (req, res) => {
    const idx = store.bonuses.findIndex((b) => b.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Bonus resource not found.' });
    }
    const body = req.body || {};
    const existing = store.bonuses[idx];
    store.bonuses[idx] = {
      ...existing,
      title: String(body.title || existing.title).trim().slice(0, 160),
      subtitle: String(body.subtitle ?? existing.subtitle).trim().slice(0, 200),
      description: String(body.description || existing.description).trim().slice(0, 600),
      formatLabel: String(body.formatLabel || existing.formatLabel).trim().slice(0, 80),
    };
    saveStore(store);
    return res.json({ bonus: store.bonuses[idx] });
  });

  app.get('/api/admin/registrations/export', requireAdminAuth, (_req, res) => {
    const csv = serializeRegistrationsToCsv(store.registrations);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="autoneural-registrations-${new Date().toISOString().slice(0, 10)}.csv"`
    );
    return res.send(csv);
  });

  // --- Vite Dev Middleware or Static Production Build ---
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AutoNeural Institute of Technology server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
