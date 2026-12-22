# Kodali Roshan — portfolio

An interactive React + TypeScript portfolio built with Vite and Three.js. Its profile README and the Dynamic Island Windows application are maintained separately.

## Development

Node 22.12+ is supported (CI uses Node 24). Run:

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```

Production base path: `/KODALIROSHAN2006/`. GitHub Pages deploys the built artifact directly from the main-branch workflow; no deployment branch is needed.

## Visuals and behavior

- The original portrait is the public GitHub avatar. The featured application uses verified public artwork, pinned to a repository commit. The nine browser demo images are local lossless WebP derivatives of the original decoded PNG/GIF pixels, dynamically loaded per feature. See the source paths and hashes in DEMO-ASSETS.md. App demos use simulated data and do not request device access.
- WebGL scenes use actual Three.js geometry. Pointer movement and scroll input affect the camera / meshes. Reduced-motion preferences, responsive styling, static fallbacks, keyboard controls and the native GitHub activity link provide alternatives.
- The interactive terminal dispatches only predefined portfolio commands; it never executes input as code. Contact commands expose fixed verified links.
- Activity data is a verified snapshot from the public GitHub contribution calendar, January 1–December 22, 2026 UTC (356 days, 104 contributions). This historical dataset is not a live counter. No automated contribution commits are needed.
- Technology tiles distinguish demonstrated use from active learning. The sole featured project is Dynamic Island for Windows.
- No analytics, API keys, external fonts, or paid APIs are required.

The v1.0 Windows executable and release remain unchanged.
