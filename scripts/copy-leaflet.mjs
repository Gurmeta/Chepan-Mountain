// Copies Leaflet from node_modules next to the map page, so nothing is loaded from a CDN.
import { cpSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const source = new URL("node_modules/leaflet/", root);
const target = new URL("public/map/vendor/leaflet/", root);

mkdirSync(fileURLToPath(target), { recursive: true });
for (const [from, to] of [
  ["dist/leaflet.js", "leaflet.js"],
  ["dist/leaflet.css", "leaflet.css"],
  ["dist/images", "images"],
  ["LICENSE", "LICENSE"],
]) {
  cpSync(fileURLToPath(new URL(from, source)), fileURLToPath(new URL(to, target)), { recursive: true });
}
