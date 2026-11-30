# Chepan Mountain

Interactive website about Chepan Mountain (Чепън планина) above Dragoman, Bulgaria, in Bulgarian, English, Ukrainian and Hebrew.

## Features

- Navigation along a ridge profile that shows how far you have read.
- Routes with elevation profiles and a GPX download for the route from Dragoman.
- Plant and animal cards, with a month filter for flowering.
- History timeline, visit notes, a panorama compass and an interactive map that loads only on demand.
- Videos that contact YouTube only after a click. Self-hosted fonts, no analytics.

The ridge profile and contour lines are approximate. Pictures labelled "Illustration" are not photographs.

## Getting started

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run check   # type check and production build
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Interactive map](docs/MAP.md)
- [Changelog](CHANGELOG.md)

## Credits and licence

Website created based on an idea by Georgi Stefanov. Facts from Wikipedia (CC BY-SA) and the Ministry of Environment and Water. Map data: OpenStreetMap contributors (ODbL). Map tiles: Esri and OpenTopoMap (CC BY-SA). Videos: Alex Markov on YouTube. The source code is released under the [MIT License](LICENSE); texts and map tiles keep their own licences.
