# Profile design system

## Visual identity

- Midnight black #050505 and carbon #0D1117 create a calm, dark canvas.
- Deep emerald #064E3B, mint #34D399 and pale mint #A7F3D0 provide structural accents and the neural-network motion.
- Platinum white #F5F5F7 and soft neutral gray maintain readable type.
- The KR monogram uses geometric strokes and a fine signature underline. Transparent, light, dark, animated and raster variants are stored under `assets/branding/`.
- Inter, Geist, Arial and monospace are system-font fallbacks; no font binaries are embedded.

## Asset usage

- Use `assets/banners/hero.svg` on the profile. `hero-static.png` is the 1800 × 600 static fallback, and `hero-static.svg` is its editable vector counterpart.
- Use the footer signature and the locally stored contact buttons and technology icons.
- SVG motion uses CSS only, has a reduced-motion condition, and leaves essential content visible without animation.
- Use native Markdown headings, text and links for readability on small screens.
- Product previews reference verified project artifacts rather than fabricated interfaces. Dynamic Island's GIF is pinned to the commit containing the full-colour version; change the reference deliberately when publishing a new approved preview.

Do not add fabricated activity, empty sections, private information, or automated commits. Keep source and release status accurate. See [asset credits](../assets/branding/CREDITS.md).

[Profile README](../README.md)
