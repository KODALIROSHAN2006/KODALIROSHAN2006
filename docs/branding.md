# Spectrum identity

The personal profile uses a primarily obsidian and midnight base, paired with platinum white typography. Each section has its own accent family: electric blue and lavender for identity, ice blue for engineering, violet/magenta for AI, champagne gold for education, ocean blue for location, mint for availability and silver for the motto. The product studio uses blue and violet light, while the original Dynamic Island interface textures and animations retain their source colours.

The compact GitHub layout uses native Markdown, HTML image elements, links and disclosure sections. No JavaScript runs inside the README. Complex interactions are confined to the companion portfolio.

## Artwork

- `assets/hero/`: 1800 × 650 animated SVG and matching static SVG and PNG. This embeds the unchanged, publicly available [GitHub avatar](https://avatars.githubusercontent.com/u/283757636?v=4), clipped to a circle; facial features and identity are not modified.
- `assets/dashboard/bento.svg`: six asymmetrical cards with distinct artwork and colour.
- `assets/animations/terminal.svg`: illustrated terminal with colour-coded responses and reduced-motion-aware cursor.
- `assets/icons/`: recognisable technology glyphs, original glass tile treatment and machine-readable source glyphs; see [visual credits](../assets/branding/CREDITS.md).
- `assets/projects/laptop.jpg`: a procedural Blender laptop. The screen uses the original app artwork; the surrounding studio lighting is illustrative.
- `assets/roadmap/platforms.svg` and `assets/experience/timeline.svg`: illustrated learning path and leadership record.
- `assets/contribution/city.svg`: real public contribution snapshot from 1 January to 22 December 2026 UTC; documented in `assets/contribution/data.json`. Column height represents daily count.
- `assets/footer/horizon.svg`: animated multicolour aurora.

All SVG motion respects reduced-motion preferences and provides meaningful static first frames. Art is illustrative unless specifically labelled an application render. The portfolio preview uses the existing unsigned v1.0 app assets without modifying the app, executable or release.

## Render

From repository root, run:

```sh
python scripts/render_spectrum.py
inkscape assets/hero/portrait-hero-static.svg --export-filename=assets/hero/portrait-hero-static.png --export-width=1800
blender -b -t 6 -P scripts/render_laptop.py -- "$PWD/assets/projects/screen-texture.png" /tmp/laptop-spectrum.png
```

Convert the Blender result to JPEG with standard image encoding. The actual UI texture is not altered by the render script.
