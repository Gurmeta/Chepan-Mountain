<div align="center">

# Chepan Mountain · Чепън планина

**An interactive, multilingual field guide to the limestone ridge above Dragoman, Bulgaria.**

[![CI](https://github.com/Gurmeta/Chepan-Mountain/actions/workflows/ci.yml/badge.svg)](https://github.com/Gurmeta/Chepan-Mountain/actions/workflows/ci.yml)
[![Deploy](https://github.com/Gurmeta/Chepan-Mountain/actions/workflows/deploy.yml/badge.svg)](https://github.com/Gurmeta/Chepan-Mountain/actions/workflows/deploy.yml)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
[![License: MIT](https://img.shields.io/badge/Code-MIT-green)](LICENSE)

### [Open the live site →](https://gurmeta.github.io/Chepan-Mountain/)

[Български](https://gurmeta.github.io/Chepan-Mountain/?lang=bg) ·
[Українська](https://gurmeta.github.io/Chepan-Mountain/?lang=uk) ·
[English](https://gurmeta.github.io/Chepan-Mountain/?lang=en) ·
[עברית](https://gurmeta.github.io/Chepan-Mountain/?lang=he)

<a href="https://gurmeta.github.io/Chepan-Mountain/?lang=en">
  <img src="docs/images/overview.jpg" alt="Home screen with contour lines, key figures and the ridge profile navigation" width="900">
</a>

</div>

**Contents:** [About](#about) · [Features](#features) · [How it works](#how-it-works) · [Getting started](#getting-started) · [Quality and security](#quality-and-security) · [Credits](#credits-and-licence)

## About

Chepan is a narrow karst ridge in the Western Balkan Mountains, rising above the town of Dragoman and its marsh. The site brings its routes, nature, history and practical advice together on a single page that works on desktop and phone, in four languages including right-to-left Hebrew.

It is a fully static application: no backend, no database and no analytics.

## Features

| Section | What you can do |
|---|---|
| **Ridge navigation** | Move between sections along an elevation profile that tracks your reading progress |
| **Trails** | Compare three routes, explore elevation profiles and download the GPX track of the Dragoman route |
| **Flora and fauna** | Browse species cards, filter plants by flowering month and animals by group |
| **Map** | Switch between four basemaps and follow the recorded route on a Leaflet map |
| **Panorama compass** | Turn a 360° dial to find the landmarks visible from the summit |
| **History and preparation** | Read the timeline, geology notes, access points and safety advice |
| **Video** | Watch drone footage, loaded from YouTube only when you press play |

<details>
<summary><b>Screenshot: flora cards</b></summary>
<br>
<img src="docs/images/flora.jpg" alt="Plant card with a flowering calendar and the list of species" width="900">
</details>

<details>
<summary><b>Screenshot: interactive map</b></summary>
<br>
<img src="docs/images/map.jpg" alt="Satellite map with the route from Dragoman to the summit" width="900">
</details>

> The ridge profile and contour lines are decorative approximations. Pictures labelled "Illustration" are not photographs. Do not rely on the site as your only navigation aid.

## How it works

```mermaid
flowchart LR
  C["Typed content<br/>bg · uk · en · he"] --> I["Language context"]
  I --> UI["React sections"]
  UI -->|"on request"| M["Leaflet map<br/>(separate page in an iframe)"]
  UI -->|"on click"| Y["YouTube<br/>privacy-enhanced player"]
  M --> T["Esri and OpenTopoMap tiles"]
  UI --> B["Vite build"] --> P["GitHub Pages"]
```

| Decision | Reason |
|---|---|
| All texts in typed objects | The compiler catches a missing translation key |
| Map loaded on demand | Leaflet and map tiles cost nothing until requested |
| Map accepts messages only from its parent page | Other pages cannot control it |
| Self-hosted fonts and Leaflet | Fewer third-party requests |

More detail: [Architecture](docs/ARCHITECTURE.md) · [Interactive map](docs/MAP.md) · [Media guide](docs/MEDIA.md)

## Getting started

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/Gurmeta/Chepan-Mountain.git
cd Chepan-Mountain
npm ci
npm run dev       # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run check` | Type check and production build |
| `npm run preview` | Serve the production build locally |
| `npm run clean` | Remove the build output |

<details>
<summary><b>Project structure</b></summary>

```text
src/
  components/   page sections, card deck, photo viewer, map frame
  content/      texts and data per language, shared media
  i18n/         language selection and right-to-left support
  lib/          contour lines, ridge profile, GPX export
public/map/     standalone Leaflet page and GeoJSON data
scripts/        build helpers
.github/        workflows, templates and Dependabot configuration
```

</details>

## Quality and security

- Every pull request runs a type check and a production build.
- `main` is protected: changes arrive through pull requests with a passing check and a linear history.
- Merges to `main` deploy automatically to GitHub Pages, with least-privilege workflow permissions.
- CodeQL code scanning, Dependabot alerts and updates, secret scanning and push protection are enabled.
- Releases follow [Semantic Versioning](https://semver.org/) and are listed in the [changelog](CHANGELOG.md).

To report a vulnerability, use **Security → Report a vulnerability** in this repository.

## Credits and licence

Website created based on an idea by **Georgi Stefanov**.

- Facts: Wikipedia (CC BY-SA) and the Ministry of Environment and Water of Bulgaria
- Map data: OpenStreetMap contributors (ODbL)
- Map tiles: Esri and OpenTopoMap (CC BY-SA)
- Videos: Alex Markov on YouTube

The source code is released under the [MIT License](LICENSE). Texts, media and map tiles keep their own licences.
