import type {
  AgeGroup,
  ParticipantStatus,
  RegistrationInput,
  SessionDay,
} from '../types/webinar';

export const PARTICIPANT_STATUSES: ParticipantStatus[] = [
  'Student',
  'IT / Software',
  'Working Professional (Non-Tech)',
  'Freelancer',
  'Business Owner / Entrepreneur',
  'Job Seeker',
];

export const AGE_GROUPS: AgeGroup[] = ['18-20', '21-25', '26-30', '31-40', '40+'];

export const SESSION_DAYS: SessionDay[] = ['Saturday', 'Sunday'];

export interface ValidationErrors {
  fullName?: string;
  email?: string;
  mobile?: string;
  ageGroup?: string;
  currentStatus?: string;
  selectedSessionDay?: string;
  portalPassword?: string;
  background?: string;
  consentAccepted?: string;
}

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

export function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateRegistrationInput(input: RegistrationInput): ValidationErrors {
  const errors: ValidationErrors = {};
  const name = (input.fullName || '').trim();
  if (name.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.fullName = 'Name must be 100 characters or fewer.';
  }

  if (!isValidEmail(input.email || '')) {
    errors.email = 'Please enter a valid email address for your LMS Login ID and receipt.';
  }

  if (!isValidIndianMobile(input.mobile || '')) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }

  if (!AGE_GROUPS.includes(input.ageGroup)) {
    errors.ageGroup = 'Please select your age group.';
  }

  if (!PARTICIPANT_STATUSES.includes(input.currentStatus)) {
    errors.currentStatus = 'Please select your profession.';
  }

  if (!SESSION_DAYS.includes(input.selectedSessionDay)) {
    errors.selectedSessionDay = 'Please pick either Saturday or Sunday for your 1-day pass.';
  }

  const pwd = (input.portalPassword || '').trim();
  if (pwd.length < 6) {
    errors.portalPassword = 'Create an LMS login password of at least 6 characters.';
  } else if (pwd.length > 72) {
    errors.portalPassword = 'Password must be 72 characters or fewer.';
  }

  if (input.background && input.background.trim().length > 160) {
    errors.background = 'Background summary must be 160 characters or fewer.';
  }

  if (!input.consentAccepted) {
    errors.consentAccepted = 'Please accept the privacy and communication terms to continue.';
  }

  return errors;
}

export function calculateDiscountPercentage(originalPrice: number, offerPrice: number): number {
  if (originalPrice <= 0 || offerPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - offerPrice) / originalPrice) * 100);
}

export function computeUpcomingWeekendDeadlineIst(nowMs: number = Date.now()): string {
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(nowMs + istOffsetMs);
  const day = istDate.getUTCDay();
  let daysUntilSaturday = (6 - day + 7) % 7;
  if (daysUntilSaturday === 0 && istDate.getUTCHours() >= 14) {
    daysUntilSaturday = 7;
  }
  if (daysUntilSaturday === 0) {
    daysUntilSaturday = 1;
  }
  const targetUtc = new Date(
    Date.UTC(
      istDate.getUTCFullYear(),
      istDate.getUTCMonth(),
      istDate.getUTCDate() + daysUntilSaturday,
      9,
      30,
      0,
      0
    )
  );
  return targetUtc.toISOString();
}

export interface CountdownState {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export function computeCountdown(deadlineIso: string, nowMs: number = Date.now()): CountdownState {
  const targetMs = Date.parse(deadlineIso);
  if (Number.isNaN(targetMs)) {
    return { totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }
  const diff = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
    isExpired: diff <= 0,
  };
}

export function computeDaysUntilSession(sessionDateLabel: string, nowMs: number = Date.now()): number {
  const parsed = Date.parse(sessionDateLabel);
  if (Number.isNaN(parsed)) {
    return 4;
  }
  const diffDays = Math.ceil((parsed - nowMs) / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
}

export function formatIstDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Upcoming Weekend · 3:00 PM IST';
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(d);
}

export function formatInrNumber(amount: number): string {
  const rounded = Math.round(Number.isFinite(amount) ? amount : 0);
  const sign = rounded < 0 ? '-' : '';
  const digits = String(Math.abs(rounded));
  if (digits.length <= 3) return `${sign}${digits}`;
  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${sign}${rest},${lastThree}`;
}
