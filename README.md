# Curcible — Brand Repository

Marketing site and brand identity assets for **Curcible**, an applied automation studio that configures AI bots, workflow automation, and infrastructure for local businesses and SaaS founders.

The site is a single-page React app (Vite + React Router) so every route shares one design-token layer, one Nav/Footer, and one set of fonts — no per-page theme drift and no full reload between pages.

## Stack

- **Vite** + **React** + **react-router-dom** (client-side routing, `BrowserRouter`)
- No CSS framework — hand-written CSS per component/page, all colour/type/shape values pulled from `src/styles/tokens.css`
- Deployed to Netlify as a static SPA (`netlify.toml`: build with `npm run build`, publish `dist/`, catch-all redirect to `index.html`)

## Structure

| Path | Purpose |
|---|---|
| `index.html` | Vite entry shell — fonts, favicon, and the hidden Netlify Forms stub (must stay static HTML here for Netlify's form-detection bot) |
| `src/main.jsx` | React root, wraps `<App />` in `<BrowserRouter>` |
| `src/App.jsx` | Route table: `/`, `/website-discovery`, `/book-a-consultation`, `/privacy`, `/terms`, `/thank-you`. New routes also need an entry in `netlify.toml` and `public/sitemap.xml`; unknown URLs get a real 404 (`public/404.html`) |
| `src/styles/tokens.css` | Design tokens — single source of truth for colour, type, shape, motion |
| `src/styles/global.css` | Resets + shared button/chip primitives |
| `src/components/` | `Nav`, `Footer` (shared across every route), `ScrollToTop` |
| `src/pages/` | One component + CSS file per route |
| `public/assets/` | Logo lockups, marks, icons (served at `/assets/...`) |

## Design system

**Theme:** Ink, paper, one plum — see the `/brand-guidelines` route for the full reference (essence, logo, colour, type, shape, components, voice).
**Accent:** Plum `#6A4858` on warm paper `#F9F7F8`
**Typefaces:** Young Serif (display) · Figtree (body/UI) · Red Hat Mono (labels/data)
**Shape:** Radius grows with surface size (4px inline → 999px pill for every button/chip)

All visual decisions live in `src/styles/tokens.css`. Edit tokens there; never hardcode colour/font values in a page component.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Housekeeping

`_legacy-static/` holds the original static HTML pages and assets this app replaced (pre-SPA `index.html`, `privacy.html`, `website-discovery.html`, `brand-guidelines.html`, `tokens.css`, `favicon.svg`, `logo.svg`, `_redirects`, and the old `assets/` folder). Their content has been fully ported into the React app — this folder is kept only so nothing was silently deleted during the migration. Safe to delete once you've confirmed the new site looks right.

## Sub-brands

- **FlowCore™** — AI scheduling bots, WhatsApp order bots, workflow automation, AI video pipelines
- **InfraKit™** — DevOps setup (Docker, CI/CD, Nginx, monitoring)
- **SiteSignal™** — Website builds for local businesses and founders
- **Virtual Front Desk** — 24/7 AI voice receptionist via Vapi.ai

## Contact

info@curcible.com
