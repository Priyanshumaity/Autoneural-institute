import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hashPasscode,
  isSafeHttpUrl,
  signRazorpayOrderPayment,
  verifyPasscode,
  verifyRazorpaySignature,
} from './paymentCrypto';

test('verifies valid Razorpay HMAC-SHA256 signatures and rejects tampered values', () => {
  const secret = 'test_secret_key_123';
  const orderId = 'order_an_123456';
  const paymentId = 'pay_an_654321';
  const sig = signRazorpayOrderPayment(orderId, paymentId, secret);

  assert.equal(
    verifyRazorpaySignature({ orderId, paymentId, signature: sig, secret }),
    true
  );
  assert.equal(
    verifyRazorpaySignature({ orderId, paymentId, signature: 'tampered_sig', secret }),
    false
  );
});

test('hashes and verifies admin passcodes with salted scrypt', () => {
  const hashed = hashPasscode('AutoNeural#2026');
  assert.ok(hashed.startsWith('scrypt:'));
  assert.equal(verifyPasscode('AutoNeural#2026', hashed), true);
  assert.equal(verifyPasscode('wrong-pass', hashed), false);
});

test('validates safe HTTP/HTTPS URLs and rejects unsafe schemes', () => {
  assert.equal(isSafeHttpUrl('https://zoom.us/j/12345'), true);
  assert.equal(isSafeHttpUrl('http://localhost:3000/portal'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,<h1>x</h1>'), false);
});
