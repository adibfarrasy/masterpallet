# Master Pallet — Homepage Clone

A faithful clone of the [masterpallet.id](https://www.masterpallet.id/) homepage, rebuilt in the
same stack the original uses: **Next.js (pages router) + Emotion** CSS-in-JS, with images hotlinked
from the live **DatoCMS** CDN.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Structure

```
pages/
  _app.js          global styles (Emotion <Global>)
  _document.js     Emotion SSR extraction (no style flash)
  index.js         homepage composition + <head> meta
components/
  Header.js        dark top-bar, sticky nav, product mega-menu, slide-in mobile drawer
  Hero.js          full-bleed carousel (8 banners + 1 YouTube slide)  ← has a TODO for you
  About.js         "Mengapa Kami"
  Products.js      "Produk Kami" — 7 category cards
  Articles.js      "Artikel Kami" — 3 latest articles
  Footer.js        addresses, contacts, hours
  FloatingWhatsApp.js
  Container.js     1140px / 5vw content rhythm
src/
  theme.js         design tokens (brand red #bd202e, etc.)
  data.js          content layer — mirrors the site's DatoCMS fields
```

## Fidelity notes

- **Font:** the original uses *Neue Frutiger* (proprietary). This clone falls back to a close
  `system-ui` stack — the only deliberate visual divergence.
- **Images:** hotlinked from `datocms-assets.com` with the same `?auto=format&fit=crop` transforms
  production uses, so they stay pixel-identical and CDN-optimized.
- **Scope:** homepage only. Nav links to `/produk`, `/kategori/*`, `/artikel/*` resolve to 404 (not
  built) — add those pages to extend the clone.

## Security

`next@13.5.6` carries a known advisory. Bump to a patched release before deploying:
`npm i next@latest`.
