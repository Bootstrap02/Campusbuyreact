// Pure helpers (no imports) so they can be unit-tested with `node --test`.

export const formatPrice = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return '';
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(n);
};

export const timeAgo = (date, now = Date.now()) => {
  const t = new Date(date).getTime();
  if (!Number.isFinite(t)) return '';
  const s = Math.max(0, Math.round((now - t) / 1000));
  const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [name, secs] of units) {
    if (s >= secs) {
      const v = Math.floor(s / secs);
      return `${v} ${name}${v > 1 ? 's' : ''} ago`;
    }
  }
  return 'just now';
};

export const productTitle = (p) => p?.title || p?.name || 'Untitled listing';
export const firstImage = (p) => (Array.isArray(p?.images) ? p.images.find((i) => typeof i === 'string' ? i : i?.url) : null);
export const imageUrl = (img) => (typeof img === 'string' ? img : img?.url || img?.secure_url || '');
export const productImages = (p) => (Array.isArray(p?.images) ? p.images.map(imageUrl).filter(Boolean) : []);

export const initials = (user) => `${(user?.firstname || '?')[0]}${(user?.lastname || '')[0] || ''}`.toUpperCase();

// Normalise a Nigerian phone number for tel:/wa.me links: 0816... -> 234816...
export const toInternationalPhone = (phone = '') => {
  const digits = String(phone).replace(/\D/g, '');
  if (digits.startsWith('234')) return digits;
  if (digits.startsWith('0')) return `234${digits.slice(1)}`;
  return digits;
};

export const passwordProblem = (pw = '') => (pw.length < 8 ? 'Password must be at least 8 characters.' : '');
export const isEmail = (v = '') => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
