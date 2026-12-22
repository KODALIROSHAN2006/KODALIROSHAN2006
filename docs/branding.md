# Immersive profile design system

## Identity and visual language

Roshan’s public GitHub avatar is the original, unchanged JPEG from [GitHub](https://avatars.githubusercontent.com/u/283757636?v=4). The portrait is framed by vector orbital rings in the hero; the raster picture itself is not synthesized or retouched. No monogram is used.

The midnight and emerald palette uses #030504, #0D1117, #064E3B, #00E5A0 and #64FFDA, with cyan and violet accents. The graphics use Inter/Arial/monospace system fallbacks and accessible native Markdown text. SVG animations are CSS-only, with reduced-motion conditions and readable first frames.

## Artwork and provenance

- `assets/hero/`: 1800×650 animated portrait hero, editable static SVG and raster fallback.
- `assets/dashboard/`, `assets/navigation/`, `assets/animations/`, `assets/roadmap/` and `assets/footer/`: original layered vector artwork. These are illustrative 2.5D graphics, not claims about live UI behavior.
- `assets/projects/laptop.jpg`: procedural Blender laptop render. The screen uses an illustrative composite of the existing Dynamic Island desktop wallpaper and a genuine popup frame; the Windows app itself was not changed. `assets/projects/screen-texture.png` preserves the source composite.
- `assets/contribution/city.svg`: original isometric visualization of the public contribution calendar. Exact daily counts are included in `assets/contribution/data.json`; snapshot through 22 Dec 2026 (UTC). Source: [GitHub contributions](https://github.com/users/KODALIROSHAN2006/contributions?from=2026-07-01&to=2026-12-22). This is a dated snapshot, not a daily automation or performance rating.
- `assets/icons/` and `assets/social/`: consistent glass-inspired tiles and buttons. See [credits](../assets/branding/CREDITS.md).

## Maintenance

`scripts/render_profile.py` regenerates the original vector composition from data and the unchanged portrait. Social buttons and technology tiles are editable SVGs. `scripts/render_laptop.py` generates the procedural 3D laptop in Blender 4.x; run from the repo root with:

```bash
blender -b -t 4 -P scripts/render_laptop.py -- assets/projects/screen-texture.png assets/projects/laptop.png
```

Export a compressed JPEG for the README. Product GIFs and screenshots link to the verified original Dynamic Island revision; do not replace with conceptual interfaces. New visuals should use a tested, versioned URL where caching matters.

[Profile README](../README.md)
