import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDiscountPercentage,
  computeCountdown,
  computeDaysUntilSession,
  formatInrNumber,
  isValidIndianMobile,
  normalizeIndianMobile,
  validateRegistrationInput,
} from './webinarLogic';

test('normalizes and validates Indian mobile numbers', () => {
  assert.equal(normalizeIndianMobile('+91 98765-43210'), '9876543210');
  assert.equal(isValidIndianMobile('9876543210'), true);
  assert.equal(isValidIndianMobile('1234567890'), false);
});

test('computes discount percentage accurately for ₹5000 to ₹9 offer', () => {
  assert.equal(calculateDiscountPercentage(5000, 9), 100);
  assert.equal(calculateDiscountPercentage(1000, 250), 75);
});

test('validates registration fields including LMS portalPassword, age group, profession, and Saturday/Sunday 1-day pass', () => {
  const valid = validateRegistrationInput({
    fullName: 'Aarav Sharma',
    email: 'aarav@example.com',
    mobile: '9876543210',
    ageGroup: '21-25',
    currentStatus: 'IT / Software',
    selectedSessionDay: 'Sunday',
    portalPassword: 'MySecretPassword123',
    background: 'B.Tech CSE',
    consentAccepted: true,
  });
  assert.deepEqual(valid, {});

  const invalid = validateRegistrationInput({
    fullName: 'A',
    email: 'bad-email',
    mobile: '12345',
    ageGroup: '99' as never,
    currentStatus: 'Student',
    selectedSessionDay: 'Saturday',
    portalPassword: '123',
    consentAccepted: false,
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.mobile);
  assert.ok(invalid.ageGroup);
  assert.ok(invalid.portalPassword);
  assert.ok(invalid.consentAccepted);
});

test('computes live countdown and days until session properly', () => {
  const now = Date.parse('2026-12-16T06:00:00.000Z');
  const future = new Date(now + 90_000).toISOString();
  const state = computeCountdown(future, now);
  assert.equal(state.isExpired, false);
  assert.equal(state.minutes, 1);

  const past = new Date(now - 5000).toISOString();
  assert.equal(computeCountdown(past, now).isExpired, true);

  assert.equal(computeDaysUntilSession('Sun, 20 Dec 2026', now), 4);
});

test('formats INR numbers deterministically in Indian numbering system', () => {
  assert.equal(formatInrNumber(9), '9');
  assert.equal(formatInrNumber(5000), '5,000');
  assert.equal(formatInrNumber(15000), '15,000');
  assert.equal(formatInrNumber(125000), '1,25,000');
});
