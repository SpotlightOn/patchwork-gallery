# 🧩 Patchwork Gallery

[![CI](https://github.com/SpotlightOn/patchwork-gallery/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/SpotlightOn/patchwork-gallery/actions/workflows/ci.yml)
[![CodeQL](https://github.com/SpotlightOn/patchwork-gallery/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/SpotlightOn/patchwork-gallery/actions/workflows/codeql.yml)
[![WordPress](https://img.shields.io/badge/wordpress-%E2%89%A56.6-21759b?logo=wordpress)](./readme.txt)
[![PHP](https://img.shields.io/badge/php-%E2%89%A58.4-777bb4?logo=php)](./readme.txt)
[![License](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

WordPress plugin that extends the core Gallery block (`core/gallery`) with additional gallery styles and variations. Every layout is a Gallery variation: it keeps the core gallery markup, inner image blocks, captions and alignment, and only adds its layout CSS and a few inspector controls.

![Mosaic Grid variation: gallery of images with irregular, morphed tile shapes below a quote](./screenshot.png)

## 🎨 Variations

| Variation | Layout | Controls |
| --- | --- | --- |
| [Mosaic Grid](#-mosaic-grid) | Square tiles with randomised, morphed tile shapes | Tile size, Gap, Randomness |
| [Grid Lanes](#-grid-lanes) | Masonry lanes from CSS `display: grid-lanes` | Column width, Gap |

More variations and block styles for `core/gallery` are planned.

### 🧱 Mosaic Grid

Responsive grid of square tiles. Each tile is nudged by a deterministic `random()` offset, so shared corners stay aligned while the tile shapes turn irregular. Browsers without `border-shape` get a `clip-path` outline fallback; browsers without `random()` fall back to a plain grid.

- **Tile size** `60–320 px` (default `130`)
- **Gap** `0–40 px` (default `10`)
- **Randomness** `0–40 px` (default `20`)

### 🪜 Grid Lanes

Masonry layout based on CSS `display: grid-lanes`. Browsers without native support load the polyfill from the [`grid-lanes-polyfill`](https://github.com/ninjamar/grid-lanes-polyfill) npm package (MIT, patched with local adaptations — see `patches/`); without JavaScript the gallery falls back to a regular grid.

- **Column width** `80–400 px` (default `220`)
- **Gap** `0–48 px` (default `16`)
- Captions span the full width below the lanes
- Works on the frontend and in the block editor canvas (native CSS in Safari, bundled polyfill elsewhere)

## 🚀 Usage

1. Insert a core **Gallery** block and add images.
2. Pick **Mosaic Grid** or **Grid Lanes** in the block variation picker (or switch later in the block toolbar).
3. Adjust the layout in the **Layout** panel in the block sidebar.

## ✅ Requirements

- WordPress >= 6.6
- PHP >= 8.4

## 📦 Installation

1. Upload the plugin folder to `/wp-content/plugins/` (or install the ZIP from a GitHub release)
2. Activate the plugin
3. Add a core Gallery block and choose a variation

## 🔧 Development

```bash
pnpm install     # one-time
pnpm start       # build + watch
pnpm build       # production build into /build
```

Other scripts: `pnpm lint:js`, `pnpm lint:css`, `pnpm typecheck`, `pnpm test-unit-js`, `pnpm run format`, `composer run lint`.

## 📄 License

MIT, see [LICENSE](LICENSE). The bundled `grid-lanes-polyfill` package is MIT-licensed, see `patches/grid-lanes-polyfill@1.1.1.patch`.
