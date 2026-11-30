// Approximate West-to-East elevation cross-section of Chepan Mountain
// (Dragoman basin ~710 m -> West ridge -> Petrovski Krast 1205.6 m -> Golemi vrah 1179 m -> East descent ~775 m).
const ELEVATION_SAMPLES: ReadonlyArray<readonly [number, number]> = [
  [0, 715],
  [55, 760],
  [120, 895],
  [190, 1025],
  [255, 1110],
  [335, 1206], // Петровски кръст (1205.6 м)
  [415, 1145],
  [495, 1085],
  [580, 1179], // Големи връх (1179.2 м, OpenStreetMap node 2821709646)
  [670, 1090],
  [755, 1015], // Седловина над Мало Малово
  [835, 920],
  [920, 825],
  [1000, 775],
];

const MIN_ELE = 700;
const MAX_ELE = 1235;
const SVG_TOP = 14;
const SVG_BOTTOM = 86;

const eleToY = (ele: number) =>
  Math.round((SVG_BOTTOM - ((ele - MIN_ELE) / (MAX_ELE - MIN_ELE)) * (SVG_BOTTOM - SVG_TOP)) * 10) /
  10;

const RIDGE: ReadonlyArray<readonly [number, number]> = ELEVATION_SAMPLES.map(([x, ele]) => [
  x,
  eleToY(ele),
]);

export const RIDGE_LINE = "M" + RIDGE.map((p) => p.join(",")).join("L");
export const RIDGE_AREA = `${RIDGE_LINE}L1000,100L0,100Z`;

/** Height of the profile at x (in SVG viewBox units 0..100), linearly interpolated. */
export function ridgeY(x: number): number {
  const found = RIDGE.findIndex(([px]) => px >= x);
  const j = found === -1 ? RIDGE.length - 1 : Math.max(found, 1);
  const [x0, y0] = RIDGE[j - 1];
  const [x1, y1] = RIDGE[j];
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
}

/** Approximate elevation in meters at horizontal coordinate x (0..1000). */
export function ridgeElevation(x: number): number {
  const found = ELEVATION_SAMPLES.findIndex(([px]) => px >= x);
  const j = found === -1 ? ELEVATION_SAMPLES.length - 1 : Math.max(found, 1);
  const [x0, e0] = ELEVATION_SAMPLES[j - 1];
  const [x1, e1] = ELEVATION_SAMPLES[j];
  return Math.round(e0 + ((x - x0) / (x1 - x0)) * (e1 - e0));
}

/** Horizontal position of station `index` out of `count`. */
export const stationX = (index: number, count: number) => (index / (count - 1)) * 1000;

/** A section becomes current once its top is this close to the top of the window. */
const READING_LINE = 120;

/**
 * Maps the scroll position to the walker position and the current section.
 * @param y current scroll position
 * @param tops scroll offset of each section, ascending
 * @param max largest reachable scroll position
 * @param target index of the section named in the address, or -1
 */
export function ridgeProgress(y: number, tops: number[], max: number, target = -1) {
  const last = tops.length - 1;
  // Short last sections can never reach the top of the window.
  const stops = tops.map((top) => Math.min(top, max));
  const pos = Math.min(Math.max(y, 0), max);
  if (max > 0 && pos >= max - 2) {
    // At the bottom several sections are visible: respect the one that was asked for.
    const current = target >= 0 && tops[target] >= max - 2 ? target : last;
    return { x: stationX(current, tops.length), current };
  }

  let i = 0;
  while (i < last - 1 && pos >= stops[i + 1]) i++;
  const span = stops[i + 1] - stops[i];
  const f = span > 0 ? Math.min(Math.max((pos - stops[i]) / span, 0), 1) : 0;
  const x = stationX(i, tops.length) + f * (1000 / last);
  const current = tops.reduce((found, top, k) => (top - pos <= READING_LINE ? k : found), 0);
  return { x, current };
}
