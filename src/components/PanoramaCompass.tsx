import { useState } from "react";
import type { PanoramaLandmark } from "../content/types";
import { useI18n } from "../i18n/I18nContext";

function shortestAngleDiff(a: number, b: number) {
  return Math.abs(((a - b + 540) % 360) - 180);
}

function findNearestLandmark(azimuth: number, landmarks: PanoramaLandmark[]): PanoramaLandmark {
  return landmarks.reduce((best, curr) =>
    shortestAngleDiff(curr.azimuth, azimuth) < shortestAngleDiff(best.azimuth, azimuth)
      ? curr
      : best,
  );
}

export default function PanoramaCompass() {
  const { content } = useI18n();
  const { panoramaLandmarks, ui } = content;
  const { compassUi } = ui;

  const [selectedId, setSelectedId] = useState<string>("vitosha");
  const [scrubAzimuth, setScrubAzimuth] = useState<number>(
    panoramaLandmarks.find((p) => p.id === "vitosha")?.azimuth ?? 141,
  );

  const selected =
    panoramaLandmarks.find((p) => p.id === selectedId) ?? panoramaLandmarks[0];
  const activeIdx = panoramaLandmarks.findIndex((p) => p.id === selected.id);

  const selectLandmark = (lm: PanoramaLandmark) => {
    setSelectedId(lm.id);
    setScrubAzimuth(lm.azimuth);
  };

  const stepLandmark = (delta: number) => {
    const nextIdx =
      (activeIdx + delta + panoramaLandmarks.length) % panoramaLandmarks.length;
    selectLandmark(panoramaLandmarks[nextIdx]);
  };

  const handleAzimuthChange = (deg: number) => {
    setScrubAzimuth(deg);
    const nearest = findNearestLandmark(deg, panoramaLandmarks);
    setSelectedId(nearest.id);
  };

  const CX = 180;
  const CY = 180;
  const OUTER_R = 144;
  const MIN_RING = 34;
  const MAX_RING = 132;

  const distToRadius = (km: number) => {
    const clamped = Math.min(Math.max(km, 1), 100);
    const norm = Math.log10(clamped + 1) / Math.log10(101);
    return MIN_RING + norm * (MAX_RING - MIN_RING);
  };

  const polarToXY = (deg: number, r: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: CX + Math.cos(rad) * r,
      y: CY + Math.sin(rad) * r,
    };
  };

  const coneStart = polarToXY(scrubAzimuth - 14, OUTER_R - 6);
  const coneEnd = polarToXY(scrubAzimuth + 14, OUTER_R - 6);
  const conePath = `M${CX},${CY} L${coneStart.x.toFixed(1)},${coneStart.y.toFixed(1)} A${OUTER_R - 6},${OUTER_R - 6} 0 0,1 ${coneEnd.x.toFixed(1)},${coneEnd.y.toFixed(1)} Z`;
  const beamEnd = polarToXY(scrubAzimuth, OUTER_R - 4);

  return (
    <div className="pat-group panorama-block">
      <div className="pat-group-head">
        <p className="mono">{compassUi.eyebrow}</p>
        <h3>{compassUi.title}</h3>
        <p className="lead">{compassUi.lead}</p>
      </div>

      <div className="panorama-grid">
        <div className="panorama-dial-panel">
          <svg
            className="panorama-dial-svg"
            viewBox="0 0 360 360"
            role="group"
            aria-label={compassUi.ariaLabel(selected.azimuth, selected.name)}
          >
            {/* Distance rings */}
            {[25, 50, 95].map((km) => {
              const r = distToRadius(km);
              return (
                <g key={km}>
                  <circle
                    cx={CX}
                    cy={CY}
                    r={r}
                    fill="none"
                    stroke="rgba(243, 237, 224, 0.12)"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={CX + 4}
                    y={CY - r + 11}
                    className="panorama-ring-label"
                  >
                    {km} {ui.kmUnit}
                  </text>
                </g>
              );
            })}

            {/* Outer compass ring */}
            <circle
              cx={CX}
              cy={CY}
              r={OUTER_R}
              fill="none"
              stroke="rgba(240, 195, 109, 0.34)"
              strokeWidth="1.2"
            />

            {/* 30-degree ticks & cardinal points */}
            {Array.from({ length: 12 }, (_, idx) => {
              const deg = idx * 30;
              const isCard = deg % 90 === 0;
              const p1 = polarToXY(deg, OUTER_R - (isCard ? 10 : 5));
              const p2 = polarToXY(deg, OUTER_R);
              const labelPos = polarToXY(deg, OUTER_R + 16);
              const cardText =
                deg === 0
                  ? compassUi.cardinals.n
                  : deg === 90
                    ? compassUi.cardinals.e
                    : deg === 180
                      ? compassUi.cardinals.s
                      : deg === 270
                        ? compassUi.cardinals.w
                        : `${deg}°`;
              return (
                <g key={deg}>
                  <line
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isCard ? "#f0c36d" : "rgba(243, 237, 224, 0.35)"}
                    strokeWidth={isCard ? 1.8 : 1}
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y + 4}
                    textAnchor="middle"
                    className={isCard ? "panorama-cardinal" : "panorama-deg"}
                  >
                    {cardText}
                  </text>
                </g>
              );
            })}

            {/* Active sightline cone & ray */}
            <path d={conePath} fill="rgba(240, 195, 109, 0.14)" />
            <line
              x1={CX}
              y1={CY}
              x2={beamEnd.x}
              y2={beamEnd.y}
              stroke="#f0c36d"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />

            {/* Landmark markers */}
            {panoramaLandmarks.map((lm) => {
              const r = distToRadius(lm.distanceKm);
              const pt = polarToXY(lm.azimuth, r);
              const isActive = lm.id === selected.id;
              return (
                <g
                  key={lm.id}
                  className="panorama-node"
                  tabIndex={0}
                  role="button"
                  aria-label={`${lm.name}, ${lm.azimuth}°, ${lm.distanceKm} ${ui.kmUnit}`}
                  onClick={() => selectLandmark(lm)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectLandmark(lm);
                    }
                  }}
                >
                  <circle cx={pt.x} cy={pt.y} r={14} fill="transparent" />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isActive ? 6.5 : 4.2}
                    fill={isActive ? "#e57c58" : "#18222c"}
                    stroke={isActive ? "#f3ede0" : "#f0c36d"}
                    strokeWidth={isActive ? 2.2 : 1.5}
                  />
                </g>
              );
            })}

            {/* Summit origin */}
            <circle cx={CX} cy={CY} r={5} fill="#f0c36d" />
            <circle cx={CX} cy={CY} r={10} fill="none" stroke="rgba(240, 195, 109, 0.4)" />
          </svg>

          <div className="panorama-scrubber">
            <label htmlFor="azimuth-slider" className="mono">
              {compassUi.azimuthSliderLabel} {scrubAzimuth}° ({selected.cardinal})
            </label>
            <input
              id="azimuth-slider"
              type="range"
              min={0}
              max={359}
              value={scrubAzimuth}
              onChange={(e) => handleAzimuthChange(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="panorama-readout">
          <div className="panorama-readout-top">
            <p className="mono panorama-meta-line">
              {compassUi.azimuthWord} {selected.azimuth}° ({selected.cardinal}) · {selected.distanceKm} {ui.kmUnit} · {selected.elevationM} {compassUi.elevationSuffix}
            </p>
            <h4>{selected.name}</h4>
            <p className="panorama-range">{selected.range}</p>
            <p className="panorama-note">{selected.note}</p>
            <p className="mono panorama-vis">
              {compassUi.visibilityPrefix} {selected.visibility}
            </p>
          </div>

          <div className="panorama-step-controls">
            <button type="button" className="deck-btn" onClick={() => stepLandmark(-1)}>
              {compassUi.prevLandmarkBtn}
            </button>
            <button type="button" className="deck-btn deck-btn-primary" onClick={() => stepLandmark(1)}>
              {compassUi.nextLandmarkBtn}
            </button>
          </div>

          <ul className="panorama-list" aria-label={compassUi.listAria}>
            {panoramaLandmarks.map((lm) => {
              const active = lm.id === selected.id;
              return (
                <li key={lm.id}>
                  <button
                    type="button"
                    className={`panorama-list-btn ${active ? "is-active" : ""}`}
                    onClick={() => selectLandmark(lm)}
                    aria-current={active ? "true" : undefined}
                  >
                    <span className="mono">{String(lm.azimuth).padStart(3, "0")}°</span>
                    <strong>{lm.name}</strong>
                    <span className="mono">
                      {lm.distanceKm} {ui.kmUnit}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
