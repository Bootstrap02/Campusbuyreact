import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { productMeta } from '../api/page.js';

const shell = '<html><head><title>x</title><!--og:start--><!--og:end--></head><body><div id="root"></div></body></html>';
const mockRes = () => { const r = { headers: {}, setHeader(k, v) { r.headers[k] = v; }, status(c) { r.code = c; return r; }, send(b) { r.body = b; return r; }, end() { return r; } }; return r; };
const product = { _id: 'a'.repeat(24), title: 'iPhone XS 64GB', price: 185000, condition: 'Used', location: 'Main gate', description: 'Clean phone', images: ['https://res.cloudinary.com/c/image/upload/v1/x.jpg'] };

test('productMeta uses the first photo, price and link', () => {
  const m = productMeta(product, 'https://campusify.test');
  assert.match(m.title, /iPhone XS 64GB – ₦185,000/);
  assert.ok(m.image.includes('f_jpg'));
  assert.equal(m.url, `https://campusify.test/product/${'a'.repeat(24)}`);
});
test('productMeta falls back when there are no images', () => {
  assert.equal(productMeta({ ...product, images: [] }, 'https://c.test').image, 'https://c.test/og-default.jpg');
});
test('handler injects product tags into the app shell', async () => {
  global.fetch = async (url) => (String(url).endsWith('/index.html') ? { ok: true, text: async () => shell } : { ok: true, json: async () => product });
  const res = mockRes();
  await handler({ headers: { host: 'campusify.test' }, query: { id: 'a'.repeat(24) } }, res);
  assert.equal(res.code, 200);
  assert.match(res.body, /og:image" content="https:\/\/res\.cloudinary\.com\/c\/image\/upload\/f_jpg/);
  assert.match(res.body, /<div id="root">/);
});
test('invalid ids and API failures still return the app with default tags', async () => {
  global.fetch = async (url) => { if (String(url).endsWith('/index.html')) return { ok: true, text: async () => shell }; throw new Error('api down'); };
  for (const id of ['not-an-id', 'b'.repeat(24)]) {
    const res = mockRes();
    await handler({ headers: { host: 'campusify.test' }, query: { id } }, res);
    assert.equal(res.code, 200);
    assert.match(res.body, /og-default\.jpg/);
  }
});
