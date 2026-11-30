const RINGS = 17;
const STEPS = 120;

/** Wobbly concentric rings around a point, ordered from the outermost inwards. */
export const CONTOURS = Array.from({ length: RINGS }, (_, index) => {
  const ring = RINGS - index;
  const radius = ring * 34;
  const points = Array.from({ length: STEPS }, (_, k) => {
    const a = (k / STEPS) * Math.PI * 2;
    const wobble = 1 + 0.13 * Math.sin(3 * a + ring * 0.35) + 0.07 * Math.sin(7 * a - ring * 0.2);
    const x = 850 + Math.cos(a) * radius * 1.55 * wobble;
    const y = 370 + Math.sin(a) * radius * 0.72 * wobble;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return { d: `M${points.join("L")}Z`, major: (ring - 1) % 4 === 0 };
});
