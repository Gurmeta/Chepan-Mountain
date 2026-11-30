# Architecture

A static single-page React application built by Vite. No backend, database or tracking.

| Path | Responsibility |
|---|---|
| `src/App.tsx` | Page layout, history timeline and the photo viewer state |
| `src/content/` | Texts and data per language, shared media and the route track |
| `src/i18n/` | Language selection and right-to-left support |
| `src/components/` | Page sections, card deck, photo viewer, map and background |
| `src/lib/` | Contour lines, ridge profile, scroll progress and GPX export |
| `src/index.css` | Theme tokens and styles |
| `public/map/` | Standalone Leaflet page, see [MAP.md](MAP.md) |

## Delivery

Pull requests run the type check and build. A push to `main` runs the deployment workflow, which is skipped while the repository is private. Vite's `base` is `/Chepan-Mountain/` on GitHub Actions and `/` locally.

## Design decisions

| Decision | Reason |
|---|---|
| Self-hosted fonts | No third-party requests for the page itself |
| Map in an on-demand iframe | Leaflet and the tiles cost nothing until requested |
| Approximate contours and ridge profile | Decorative; not for navigation |
| YouTube players load on click | No third-party requests before the visitor asks |
