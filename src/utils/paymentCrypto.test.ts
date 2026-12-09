import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {
  computeRazorpayOrderSignature,
  verifyRazorpayOrderSignature,
  verifyRazorpayWebhookSignature,
  hashPasswordScrypt,
  verifyPasswordScrypt,
} from './paymentCrypto';

test('verifies valid Razorpay order signatures and rejects forged ones', () => {
  const secret = 'test_secret_key_for_unit_test';
  const orderId = 'order_AN123456';
  const paymentId = 'pay_AN987654';
  const sig = computeRazorpayOrderSignature(orderId, paymentId, secret);

  assert.equal(verifyRazorpayOrderSignature(orderId, paymentId, sig, secret), true);
  assert.equal(verifyRazorpayOrderSignature(orderId, paymentId, `${sig}0`, secret), false);
  assert.equal(verifyRazorpayOrderSignature(orderId, 'pay_TAMPERED', sig, secret), false);
  assert.equal(verifyRazorpayOrderSignature(orderId, paymentId, sig, 'wrong_secret'), false);
});

test('verifies Razorpay webhook payload signature strictly', () => {
  const webhookSecret = 'whsec_test_12345';
  const rawPayload = JSON.stringify({ event: 'payment.captured', payload: { payment: { entity: { id: 'pay_1' } } } });
  const validSig = crypto.createHmac('sha256', webhookSecret).update(rawPayload).digest('hex');

  assert.equal(verifyRazorpayWebhookSignature(rawPayload, validSig, webhookSecret), true);
  assert.equal(verifyRazorpayWebhookSignature(`${rawPayload} `, validSig, webhookSecret), false);
  assert.equal(verifyRazorpayWebhookSignature(rawPayload, 'invalid', webhookSecret), false);
});

test('hashes and verifies admin credentials safely with scrypt', () => {
  const hash = hashPasswordScrypt('AutoNeural#2026!');
  assert.equal(verifyPasswordScrypt('AutoNeural#2026!', hash), true);
  assert.equal(verifyPasswordScrypt('WrongPassword', hash), false);
});
