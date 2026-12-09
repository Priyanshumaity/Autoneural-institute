import type {
  CountdownState,
  ParticipantStatus,
  RegistrationFormInput,
  RegistrationRecord,
  SessionDay,
} from '../types/webinar';

export const SESSION_DAYS: SessionDay[] = ['Saturday', 'Sunday'];

export const PARTICIPANT_STATUSES: ParticipantStatus[] = [
  'Student',
  'Working Professional',
  'Job Seeker',
  'Freelancer',
  'Entrepreneur',
  'Business Owner',
  'Other',
];

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export interface ValidationErrors {
  fullName?: string;
  email?: string;
  mobile?: string;
  currentStatus?: string;
  selectedSessionDay?: string;
  background?: string;
  consentAccepted?: string;
}

export function validateRegistrationInput(input: RegistrationFormInput): ValidationErrors {
  const errors: ValidationErrors = {};

  const trimmedName = input.fullName.trim();
  if (!trimmedName || trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (trimmedName.length > 120) {
    errors.fullName = 'Name must be 120 characters or fewer.';
  }

  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address for your webinar access link.';
  }

  if (!isValidIndianMobile(input.mobile)) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
  }

  if (!PARTICIPANT_STATUSES.includes(input.currentStatus)) {
    errors.currentStatus = 'Please select your current status.';
  }

  if (!SESSION_DAYS.includes(input.selectedSessionDay)) {
    errors.selectedSessionDay = 'Please choose either Saturday or Sunday for your ₹9 seat.';
  }

  if (input.background && input.background.trim().length > 300) {
    errors.background = 'Background details must be 300 characters or fewer.';
  }

  if (!input.consentAccepted) {
    errors.consentAccepted = 'Please accept the Privacy Policy and Terms to proceed with registration.';
  }

  return errors;
}

export function computeCountdown(deadlineIso: string, nowEpochMs: number): CountdownState {
  const deadlineMs = Date.parse(deadlineIso);
  if (Number.isNaN(deadlineMs)) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true,
      totalSecondsRemaining: 0,
    };
  }

  const diffMs = deadlineMs - nowEpochMs;
  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true,
      totalSecondsRemaining: 0,
    };
  }

  const totalSecondsRemaining = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSecondsRemaining / 86400);
  const hours = Math.floor((totalSecondsRemaining % 86400) / 3600);
  const minutes = Math.floor((totalSecondsRemaining % 3600) / 60);
  const seconds = totalSecondsRemaining % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isExpired: false,
    totalSecondsRemaining,
  };
}

export function formatIstDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'IST';
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date) + ' IST';
}

export function computeUpcomingWeekendDeadlineIst(nowEpochMs: number): string {
  // Compute a deterministic upcoming Saturday 15:00 IST (+05:30) deadline relative to server time
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  const istNow = new Date(nowEpochMs + IST_OFFSET_MS);
  const dayOfWeek = istNow.getUTCDay(); // 0=Sun..6=Sat
  let daysUntilSat = (6 - dayOfWeek + 7) % 7;
  if (daysUntilSat === 0 && istNow.getUTCHours() >= 15) {
    daysUntilSat = 7;
  }
  const targetIst = new Date(
    Date.UTC(
      istNow.getUTCFullYear(),
      istNow.getUTCMonth(),
      istNow.getUTCDate() + daysUntilSat,
      15,
      0,
      0
    )
  );
  // Convert back from IST wall-clock representation to real UTC epoch
  const targetUtc = new Date(targetIst.getTime() - IST_OFFSET_MS);
  return targetUtc.toISOString();
}

export function calculateDiscountPercentage(originalPrice: number, offerPrice: number): number {
  if (originalPrice <= 0 || offerPrice < 0 || offerPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - offerPrice) / originalPrice) * 1000) / 10;
}

export function escapeCsvCell(value: string | number | boolean | undefined): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function serializeRegistrationsToCsv(records: RegistrationRecord[]): string {
  const headers = [
    'Registration Code',
    'Full Name',
    'Email',
    'Mobile',
    'Session Day',
    'Status',
    'Background',
    'Payment Status',
    'Amount (INR)',
    'Order ID',
    'Payment ID',
    'Mode',
    'Created At',
    'Verified At',
  ];
  const rows = records.map((r) =>
    [
      r.registrationCode,
      r.fullName,
      r.email,
      r.mobile,
      r.selectedSessionDay || 'Saturday',
      r.currentStatus,
      r.background,
      r.paymentStatus,
      r.amountInr,
      r.razorpayOrderId,
      r.razorpayPaymentId,
      r.paymentMode,
      r.createdAt,
      r.verifiedAt || '',
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

export function isDuplicateConfirmedRegistration(
  existing: RegistrationRecord[],
  email: string,
  mobile: string
): RegistrationRecord | undefined {
  const cleanEmail = email.trim().toLowerCase();
  const cleanMobile = normalizeIndianMobile(mobile);
  return existing.find(
    (r) =>
      r.paymentStatus === 'confirmed' &&
      (r.email.trim().toLowerCase() === cleanEmail ||
        normalizeIndianMobile(r.mobile) === cleanMobile)
  );
}
