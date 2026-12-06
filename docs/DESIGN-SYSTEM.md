# Curcible design system

Everything visual comes from `src/styles/tokens.css`. Components use token names, never raw values.

## Layers
| Layer | Where | Rule |
|---|---|---|
| Tokens | `src/styles/tokens.css` | Colour, type, space, shape, motion, z-index. The only place raw values live. |
| Base | `src/styles/base.css` | Reset, `html` type, focus ring, `h1`/`h2` defaults. |
| Utilities | `src/styles/utilities.css` | `.wrap`, `.band` (zero specificity via `:where`, so sections override them), `.display`, `.vh`, `.nw`. |
| Primitives | `src/components/ui/` | `Button`, `Tag`, `Reveal`, `SectionHead`, `Icon`. Reused by every section. |
| Layout | `src/components/layout/` | `Header`, `MobileMenu`, `Brand`, `SkipLink`, `Footer`. |
| Sections | `src/sections/<name>/` | One folder per page section: component, its CSS, its local data. |

## Principles
- **Content first.** The page is prerendered at build time, so text and layout exist before any script runs. `Reveal` and the 3D film are additions, not requirements.
- **Calm motion.** Every transition respects `prefers-reduced-motion`. One easing (`--ease-out`), two durations (`--t-fast`, `--t-base`).
- **Accessible by default.** Visible focus ring (`--acc-t`), 48px touch targets (44px in the header), text contrast checked against `--studio`, `--ink` and `--white`, skip link, labelled landmarks.
- **Mobile first in spirit.** Breakpoints: 1080 (menu), 820 (tablet), 640 (phone), 520 (small phone). CSS cannot put variables in media queries, so these numbers are repeated; search for them before changing one.
- **Light.** The 3D scene (three.js) loads as a separate chunk after first paint. No CSS-in-JS, no UI library.

## Adding a section
1. Create `src/sections/<name>/<Name>.jsx` and `<Name>.css`.
2. Use `.wrap` and `.band` for width and padding, `SectionHead` for the opener, `Reveal` for entrances.
3. Put copy in `src/content/` if it is a list, and import the component in `src/App.jsx`.

## Root state classes
A few states live on `<html>` because CSS across the page reads them: `js` (script running), `boot`/`ready` (entrance), `gl` (3D running), `past` (scrolled past the hero), `night` (dark part of the film). They are set through `src/lib/rootClass.js`.

## Images and video
Page images and videos live in `src/assets/` (`images/jobs`, `images/mascot`, `images/concepts`, `video`) and are used only through the helpers in `src/assets/index.js` (`jobImage`, `mascotImage`, `conceptImage`, `conceptVideo`). Never write an `/assets/...` path in a component. Anything that needs a fixed public URL (share image, favicon, email logo, brand SVGs) stays in `public/assets/`.
