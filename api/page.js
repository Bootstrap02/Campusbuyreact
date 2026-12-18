// Serves the single-page app for /product/:id with that product's link-preview tags
// (photo, title, price) so WhatsApp, Facebook, X, Telegram etc. show the product when a link is shared.
import { clip, fetchIndex, getOrigin, injectTags, ogImage, sendHtml } from '../server/og.js';

const API = (process.env.VITE_API_URL || process.env.API_URL || 'https://campusbuy-backend-nkmx.onrender.com').replace(/\/$/, '');
const naira = (n) => (Number.isFinite(Number(n)) && Number(n) > 0 ? `₦${Number(n).toLocaleString('en-NG')}` : '');

export const defaultMeta = (origin) => ({
  title: 'Campusify – Buy and sell on your campus',
  description: 'Campusify is the campus marketplace where students buy and sell from people on their own campus.',
  image: `${origin}/og-default.jpg`,
  url: origin,
  siteName: 'Campusify',
});

export const productMeta = (product, origin) => {
  const first = (product.images || []).map((i) => (typeof i === 'string' ? i : i?.url)).find(Boolean);
  const title = product.title || product.name || 'Listing on Campusify';
  const price = naira(product.price ?? product.price1);
  const where = [product.condition, product.location || product.university].filter(Boolean).join(' · ');
  return {
    ...defaultMeta(origin),
    title: `${title}${price ? ` – ${price}` : ''} | Campusify`,
    description: clip([where, product.description].filter(Boolean).join(' – ')) || defaultMeta(origin).description,
    image: ogImage(first) || `${origin}/og-default.jpg`,
    url: `${origin}/product/${product._id}`,
    type: 'product',
  };
};

const fetchProduct = async (id) => {
  if (!/^[a-f0-9]{24}$/i.test(id)) return null;
  try {
    const res = await fetch(`${API}/getproduct/${id}`, { signal: AbortSignal.timeout(6000) });
    return res.ok ? await res.json() : null;
  } catch {
    return null; // API asleep or down: fall back to the default preview rather than failing the page
  }
};

export default async function handler(req, res) {
  const origin = getOrigin(req);
  const id = String((req.query || {}).id || '');
  const [html, product] = await Promise.all([fetchIndex(origin), fetchProduct(id)]);
  if (!html) {
    res.setHeader('Location', '/');
    return res.status(307).end();
  }
  // Cache longer when we have real product data; briefly when we fell back, so the next share can pick up the image
  return sendHtml(res, injectTags(html, product ? productMeta(product, origin) : defaultMeta(origin)), { maxAge: product ? 600 : 30 });
}
