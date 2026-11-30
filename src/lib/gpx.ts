import type { Trail } from "../content/bg";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildTrailGpx(trail: Trail): string {
  const wpts = trail.waypoints
    .map(
      (pt) => `  <wpt lat="${pt.lat.toFixed(6)}" lon="${pt.lon.toFixed(6)}">
    <ele>${pt.ele}</ele>
    <name>${escapeXml(pt.name)}</name>
    <desc>${escapeXml(pt.note)}</desc>
  </wpt>`,
    )
    .join("\n");

  const trackPoints = trail.track ?? trail.waypoints;
  const trkpts = trackPoints
    .map(
      (pt) => `      <trkpt lat="${pt.lat.toFixed(6)}" lon="${pt.lon.toFixed(6)}">
        <ele>${pt.ele}</ele>
      </trkpt>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Chepan Mountain Topographic Atlas" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>${escapeXml(trail.name)}</name>
    <desc>${escapeXml(`${trail.distance} · ${trail.ascent} · ${trail.summary}`)}</desc>
  </metadata>
${wpts}
  <trk>
    <name>${escapeXml(trail.name)}</name>
    <trkseg>
${trkpts}
    </trkseg>
  </trk>
</gpx>
`;
}

export function downloadTrailGpx(trail: Trail): void {
  const xml = buildTrailGpx(trail);
  const blob = new Blob([xml], { type: "application/gpx+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `chepan-${trail.id}.gpx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
