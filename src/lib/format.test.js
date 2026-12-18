import test from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice, timeAgo, toInternationalPhone, passwordProblem, isEmail, productImages, initials } from './format.js';

test('formatPrice formats naira and ignores junk', () => {
  assert.match(formatPrice(55000), /55,000/);
  assert.equal(formatPrice('abc'), '');
});

test('timeAgo', () => {
  const now = Date.UTC(2026, 0, 10, 12, 0, 0);
  assert.equal(timeAgo(now - 30 * 1000, now), 'just now');
  assert.equal(timeAgo(now - 2 * 3600 * 1000, now), '2 hours ago');
  assert.equal(timeAgo(now - 86400 * 1000, now), '1 day ago');
  assert.equal(timeAgo('nonsense', now), '');
});

test('toInternationalPhone', () => {
  assert.equal(toInternationalPhone('0816 491 0957'), '2348164910957');
  assert.equal(toInternationalPhone('+2348164910957'), '2348164910957');
});

test('validators', () => {
  assert.ok(isEmail('a@b.co'));
  assert.ok(!isEmail('a@b'));
  assert.ok(passwordProblem('short'));
  assert.equal(passwordProblem('longenough'), '');
});

test('productImages handles strings, objects and missing', () => {
  assert.deepEqual(productImages({ images: ['a', { url: 'b' }, null] }), ['a', 'b']);
  assert.deepEqual(productImages({}), []);
});

test('initials', () => assert.equal(initials({ firstname: 'ada', lastname: 'obi' }), 'AO'));
