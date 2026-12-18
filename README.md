# Campusify web (v2)

Vite + React 18 + React Router 6 + Tailwind. No other runtime dependencies.

```bash
cp .env.example .env     # set VITE_API_URL
npm install
npm run dev              # http://localhost:3000
npm test                 # unit tests for lib/ helpers
npm run build            # production build in dist/
```

Deploy on Vercel as-is (`vercel.json` already rewrites all routes to `index.html`).

## Structure
```
src/
  lib/         api client (auth header, silent token refresh, typed endpoints), config, pure helpers + tests
  context/     Auth, Wishlist, Toast, Campus (selected university)
  hooks/       useFetch, useDebounce, useCategories, useDocumentTitle
  components/  ui/ (Button, Field, Modal, ...), layout/ (Navbar, Footer, tab bar, ProtectedRoute), product/
  pages/       Home, Search, ProductDetail, Store, Messages, Wishlist, Account, Referrals, sell/, auth/, static/
  data/        universities, fallback categories, privacy policy text
```

## Deploying on Vercel
`vercel.json` tells Vercel this is a Vite project that outputs to `dist` (the old Create React App setup used `build`). Leave the project's Framework Preset on "Vite" (or "Other"); `vercel.json` takes priority over dashboard settings for the build command and output directory.

Environment variables: `VITE_API_URL` (your API) and `SITE_URL` (e.g. `https://campusify.net`).

## Link previews (WhatsApp / Facebook / X)
Sharing a `/product/:id` link shows the product photo, title and price. `api/page.js` (a Vercel serverless function) loads the product from the API and writes the preview tags into the page; see the rewrite in `vercel.json`.
- WhatsApp caches previews. To refresh one, add `?v=2` to the link.
- If the API is asleep (free Render tier), the first share falls back to the Campusify card and picks up the product photo on a later share.
