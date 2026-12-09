import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeIndianMobile,
  isValidIndianMobile,
  isValidEmail,
  validateRegistrationInput,
  computeCountdown,
  computeUpcomingWeekendDeadlineIst,
  calculateDiscountPercentage,
  serializeRegistrationsToCsv,
  isDuplicateConfirmedRegistration,
} from './webinarLogic';
import type { RegistrationRecord } from '../types/webinar';

test('normalizes and validates Indian mobile numbers accurately', () => {
  assert.equal(normalizeIndianMobile('+91 98765-43210'), '9876543210');
  assert.equal(normalizeIndianMobile('09876543210'), '9876543210');
  assert.equal(isValidIndianMobile('9876543210'), true);
  assert.equal(isValidIndianMobile('+91 6123456789'), true);
  assert.equal(isValidIndianMobile('5123456789'), false);
  assert.equal(isValidIndianMobile('98765'), false);
});

test('validates emails and complete registration payloads strictly', () => {
  assert.equal(isValidEmail('student@iitkgp.ac.in'), true);
  assert.equal(isValidEmail('invalid-email'), false);

  const invalid = validateRegistrationInput({
    fullName: 'A',
    email: 'bad',
    mobile: '12345',
    currentStatus: 'Student',
    selectedSessionDay: 'Monday' as never,
    background: '',
    consentAccepted: false,
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.mobile);
  assert.ok(invalid.selectedSessionDay);
  assert.ok(invalid.consentAccepted);

  const valid = validateRegistrationInput({
    fullName: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    mobile: '9876543210',
    currentStatus: 'Working Professional',
    selectedSessionDay: 'Sunday',
    background: 'Software Analyst',
    consentAccepted: true,
  });
  assert.deepEqual(valid, {});
});

test('computes synchronized countdown accurately and handles expiration', () => {
  const now = Date.parse('2026-12-09T10:00:00.000Z');
  const future = Date.parse('2026-12-11T12:30:45.000Z');
  const state = computeCountdown(new Date(future).toISOString(), now);
  assert.equal(state.isExpired, false);
  assert.equal(state.days, 2);
  assert.equal(state.hours, 2);
  assert.equal(state.minutes, 30);
  assert.equal(state.seconds, 45);

  const expired = computeCountdown('2026-12-08T10:00:00.000Z', now);
  assert.equal(expired.isExpired, true);
  assert.equal(expired.totalSecondsRemaining, 0);
});

test('computes upcoming Saturday 3:00 PM IST deadline reliably', () => {
  // Wednesday Dec 9, 2026 10:00 UTC -> Saturday Dec 12, 2026 15:00 IST = 09:30 UTC
  const wedMs = Date.parse('2026-12-09T10:00:00.000Z');
  const deadline = computeUpcomingWeekendDeadlineIst(wedMs);
  assert.equal(deadline, '2026-12-12T09:30:00.000Z');
});

test('calculates price reduction accurately and prevents duplicate confirmed registrations', () => {
  assert.equal(calculateDiscountPercentage(5000, 9), 99.8);

  const existing: RegistrationRecord[] = [
    {
      id: 'reg_1',
      registrationCode: 'AN-2026-0001',
      fullName: 'Rohan Sen',
      email: 'rohan@example.com',
      mobile: '9876543210',
      currentStatus: 'Student',
      selectedSessionDay: 'Saturday',
      background: 'B.Tech CSE',
      consentAccepted: true,
      paymentStatus: 'confirmed',
      amountInr: 9,
      currency: 'INR',
      razorpayOrderId: 'order_123',
      razorpayPaymentId: 'pay_123',
      paymentMode: 'razorpay_test',
      communicationLog: { emailDispatched: true, whatsappDispatched: true },
      createdAt: '2026-12-09T10:00:00.000Z',
      updatedAt: '2026-12-09T10:01:00.000Z',
    },
  ];

  assert.ok(isDuplicateConfirmedRegistration(existing, 'ROHAN@example.com', '8888888888'));
  assert.ok(isDuplicateConfirmedRegistration(existing, 'other@example.com', '+91 9876543210'));
  assert.equal(isDuplicateConfirmedRegistration(existing, 'new@example.com', '9123456789'), undefined);

  const csv = serializeRegistrationsToCsv(existing);
  assert.match(csv, /AN-2026-0001/);
  assert.match(csv, /Rohan Sen/);
  assert.match(csv, /Saturday/);
});
