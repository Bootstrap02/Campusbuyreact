import test from 'node:test';
import assert from 'node:assert/strict';
import { esc, clip, ogImage, injectTags, getOrigin } from '../server/og.js';

const page = `<!doctype html><html><head><title>Old</title>
<!--og:start--><meta property="og:title" content="old" /><!--og:end--></head><body><div id="root"></div></body></html>`;

test('esc escapes html-significant characters', () => assert.equal(esc(`<a href="x">&`), '&lt;a href=&quot;x&quot;&gt;&amp;'));
test('clip shortens on word-ish boundary with ellipsis', () => {
  assert.equal(clip('a  b\n c', 50), 'a b c');
  assert.ok(clip('x'.repeat(300), 100).endsWith('…'));
  assert.equal(clip('x'.repeat(300), 100).length, 100);
});
test('ogImage turns cloudinary urls into sized jpgs and ignores others', () => {
  assert.equal(ogImage('https://res.cloudinary.com/c/image/upload/v17/a/b.webp'), 'https://res.cloudinary.com/c/image/upload/f_jpg,q_auto,w_1000,c_limit/v17/a/b.webp');
  assert.equal(ogImage('https://res.cloudinary.com/c/image/upload/f_auto,q_auto,w_500/v17/b.jpg', 800), 'https://res.cloudinary.com/c/image/upload/f_jpg,q_auto,w_800,c_limit/v17/b.jpg');
  assert.equal(ogImage('https://x.com/a.jpg'), 'https://x.com/a.jpg');
  assert.equal(ogImage(undefined), '');
});
test('injectTags replaces the block and the title, and escapes values', () => {
  const out = injectTags(page, { title: 'Pump "A" & B', description: 'd', image: 'https://i/x.jpg', url: 'https://s/p', siteName: 'S' });
  assert.match(out, /<title>Pump &quot;A&quot; &amp; B<\/title>/);
  assert.match(out, /property="og:image" content="https:\/\/i\/x\.jpg"/);
  assert.doesNotMatch(out, /content="old"/);
  assert.equal((out.match(/<!--og:start-->/g) || []).length, 1);
});
test('injectTags still works when the marker block is missing', () => {
  const out = injectTags('<html><head><title>t</title></head><body></body></html>', { title: 'T', description: 'd', image: 'i', url: 'u', siteName: 'S' });
  assert.match(out, /og:title/);
});
test('getOrigin uses forwarded headers', () => {
  assert.equal(getOrigin({ headers: { 'x-forwarded-host': 'a.com', 'x-forwarded-proto': 'https' } }), 'https://a.com');
});
