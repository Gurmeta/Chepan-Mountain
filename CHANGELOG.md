# Changelog

Notable changes to this project. Versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed

- Mobile layout: elevation profile, filters, cards, map popup and the current section name.
- Right-to-left pages no longer scroll sideways.
- Keyboard focus in the photo viewer.
- Map accepts messages only from the embedding page.

### Added

- Labels on pictures that are not photographs.
- English, Ukrainian and Hebrew texts.
- Topographic atlas design in React with self-hosted condensed and monospace fonts.
- Ridge profile navigation that shows scroll progress.
- Hero with contour lines, herbarium with a month slider, history, map and visit sections.

### Changed

- YouTube players load only after a click.
- Routes without a recorded track offer no map view or GPX download.
- Unsupported statements removed from the texts.
- Map in the atlas colours, with the summit from OpenStreetMap, Leaflet served locally and the legend clear of the attribution on phones.
- Texts rewritten from sourced facts.

### Removed

- First draft pages, their placeholder media and unused dependencies.

## [0.1.0] - 2026-11-29

### Added

- First site draft with placeholder media.
- Continuous integration, deployment workflow and release notes configuration.
- Interactive map with selectable basemaps and the sourced mountain coordinates.

### Changed

- Deployment runs only from a public repository.
