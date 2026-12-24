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

## Editorial portfolio

The public root uses a personalized editorial layout adapted from ECHO by Jishnu Mondal (see editorial/SOURCE-NOTICE.txt). The original React engineering studio remains available at /KODALIROSHAN2006/studio.html. The Pages build copies the editorial source to the deployed root after Vite builds the original studio, and copies the same verified calendar snapshot used by the profile into the fallback file. The editorial page requests the canonical public feed on opening and every five minutes and offers manual refresh. This data is periodically refreshed, not a real-time stream. Feature-selector artwork is from the existing verified demo; device data is simulated. The carousel has a non-WebGL fallback, and the project showcase has keyboard-accessible feature controls.
