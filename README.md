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
