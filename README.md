# curcible.com

The Curcible website: one static page, deployed by Netlify from `public/` on every push to `master`. There is no build step.

| Path | What it is |
|---|---|
| `public/index.html` | The page, with its styles inline |
| `public/app.js` | Showroom, mix-and-match and scroll behaviour |
| `public/scene.js` | The 3D opening scene (three.js, served from `public/vendor/three/`) |
| `public/book.js` | The booking card; free times and bookings go to the n8n workflow at n8n.curcible.com |
| `public/ga.js` | Google Analytics, skipped under Do Not Track |
| `public/privacy.html`, `public/terms.html` | Served at /privacy and /terms (see `netlify.toml`) |
| `netlify/edge-functions/hotlink.js` | Stops other sites embedding our `/assets` and `/media` files |
| `public/assets/` | Brand files, concept stills and scroll-through videos |
| `public/media/` | Social post media, linked from the posts themselves; do not remove |

To preview locally, serve the folder, for example `python -m http.server 8080 -d public`, and open http://localhost:8080. The booking card only loads free times on origins the n8n workflow allows.
