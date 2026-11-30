# Interactive map

A standalone [Leaflet](https://leafletjs.com/) page in `public/map/`. It is copied unchanged into the build and published at `/Chepan-Mountain/map/index.html`. The React app embeds it through [`InteractiveMap.tsx`](../src/components/InteractiveMap.tsx).

## Files

| File | Purpose |
|---|---|
| `index.html` | Page, styles and map logic (no build step) |
| `data.json` | GeoJSON features: summit, marsh, trailhead and the route from Dragoman |
| `vendor/leaflet/` | Generated copy of Leaflet (not committed), made by `scripts/copy-leaflet.mjs` before `dev` and `build` |

## Behaviour

- **Lazy by design:** the site shows a button; the iframe (and so the data and tiles) loads only after the visitor clicks.
- **Basemaps:** Esri World Topo (default), OpenTopoMap, Esri Imagery and Esri Light Gray, without API keys. The choice is remembered in `localStorage`.
- **Popup text is escaped.** Names from external data must never be inserted as raw HTML.
- Leaflet is served from the same origin; its version is pinned in `package.json`. Only the tiles come from third parties.

## Data

Peaks, trails, villages and other layers will be generated from OpenStreetMap. Do not add hand-drawn or unsourced features.

## Running locally

The page fetches `data.json`, so it must be served over HTTP; opening it as a file shows an explanatory message.

```bash
npm run dev            # then open http://localhost:3000/map/index.html
# or, without Vite:
npx serve public/map
```

Use the explicit `index.html` path in development: the Vite dev server answers directory URLs with the SPA shell.

## Basemap terms

- **Esri** tiles are free for light use with attribution (already shown on the map). Heavy traffic would need an ArcGIS or MapTiler plan.
- **OpenTopoMap** is a volunteer-run service; keep usage moderate.
- **CARTO** and **openstreetmap.org** tiles were removed on purpose: CARTO now returns an "API key required" watermark, and the OSM tile servers block requests without a `Referer` (such as a page opened from disk) under their tile usage policy.

## Data credits

Summit: OpenStreetMap contributors (ODbL). Map tiles: Esri and OpenTopoMap (CC BY-SA).
