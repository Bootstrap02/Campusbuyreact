// Link-preview ("Open Graph") helpers shared by the serverless page handlers.
// WhatsApp, Facebook, X and Telegram do not run JavaScript, so a single-page app must
// have the preview tags written into the HTML *on the server* for each product URL.

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const clip = (s, n = 160) => {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t;
};

/**
 * Cloudinary image -> a JPEG sized for link previews (WhatsApp wants a reasonably small JPG/PNG, not AVIF/WebP).
 * Non-Cloudinary URLs are returned unchanged.
 */
export const ogImage = (url, width = 1000) => {
  if (typeof url !== 'string' || !url) return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  const t = `f_jpg,q_auto,w_${width},c_limit`;
  // drop any transformation segment already present (everything between /upload/ and the version/public id)
  return url.replace(/\/upload\/(?:[a-z]{1,3}_[^/]*\/)*/, `/upload/${t}/`);
};

export const getOrigin = (req) => {
  const host = req.headers['x-forwarded-host'] || req.headers.host || '';
  const proto = (req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  return `${proto}://${host}`;
};

export const buildTags = ({ title, description, image, url, siteName, type = 'website' }) => `<!--og:start-->
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${esc(url)}" />
    <meta property="og:site_name" content="${esc(siteName)}" />
    <meta property="og:type" content="${esc(type)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:alt" content="${esc(title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${esc(image)}" />
    <!--og:end-->`;

/** Replace the default tag block (and <title>) in the built index.html. */
export const injectTags = (html, meta) => {
  const tags = buildTags(meta);
  let out = /<!--og:start-->[\s\S]*?<!--og:end-->/.test(html)
    ? html.replace(/<!--og:start-->[\s\S]*?<!--og:end-->/, () => tags)
    : html.replace('</head>', () => `  ${tags}\n  </head>`);
  out = out.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>`);
  return out;
};

/** Fetch the deployed single-page index.html (it is a static file, so it never loops back into the function). */
export const fetchIndex = async (origin, { timeoutMs = 5000 } = {}) => {
  try {
    const res = await fetch(`${origin}/index.html`, { signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) return null;
    const text = await res.text();
    return text.includes('<div id="root">') ? text : null;
  } catch {
    return null;
  }
};

export const sendHtml = (res, html, { maxAge = 3600 } = {}) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${maxAge}, stale-while-revalidate=86400`);
  res.status(200).send(html);
};
