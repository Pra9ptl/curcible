# curcible.com

The Curcible website: a React (Vite) single page, prerendered at build time and deployed by Netlify on every push to `master`.

```powershell
npm install
npm run dev      # http://localhost:8080 (an origin the booking workflow allows)
npm run build    # dist/, prerendered
npm test         # booking slot helpers
```

| Path | What it is |
|---|---|
| `index.html` | Vite shell: meta tags, fonts, analytics, the entrance script |
| `src/App.jsx`, `src/main.jsx` | Page composition; browser entry (hydrates the prerendered HTML) |
| `src/sections/` | Hero (3D film), Automations, Showroom, Curcible Sites, Contact + booking card |
| `src/components/` | Shared UI primitives (`ui/`) and layout (`layout/`) |
| `src/content/` | Copy and data: nav, jobs, steps, the ten concept sites |
| `src/hooks/`, `src/lib/` | Reveal, in-view, reduced-motion hooks; root-class helper |
| `src/assets/` | All images and videos used by the page, loaded only through `src/assets/index.js` (fingerprinted; a wrong name fails the build) |
| `src/styles/` | Design tokens, base, utilities, page entrance |
| `scripts/prerender.mjs` | Renders the page into `dist/index.html` after the build |
| `public/` | Served as is: `assets/` (share image, favicon and brand SVGs that need a fixed URL), `media/` (social post media, linked from the posts; do not remove), `privacy.html`, `terms.html`, `404.html`, `ga.js` (analytics, skipped under Do Not Track) |
| `netlify/edge-functions/hotlink.js` | Stops other sites embedding our `/assets` and `/media` files |
| `netlify.toml` | Build, redirects, security headers |

The booking card reads free times from and writes bookings to the n8n workflow at n8n.curcible.com. Override with `VITE_BOOKING_API`. See `docs/DESIGN-SYSTEM.md` for the design system.
