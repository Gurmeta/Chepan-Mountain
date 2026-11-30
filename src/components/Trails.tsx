import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { downloadTrailGpx } from "../lib/gpx";
import Section from "./Section";

interface TrailsProps {
  onFocusTrailOnMap?: (trailId: string) => void;
}

export default function Trails({ onFocusTrailOnMap }: TrailsProps) {
  const { content } = useI18n();
  const { trails, ui } = content;
  const { trailsUi, sectionsMeta } = ui;

  const [selectedId, setSelectedId] = useState(trails[0].id);
  const [activePointIdx, setActivePointIdx] = useState<number>(trails[0].waypoints.length - 1);

  const trail = trails.find((t) => t.id === selectedId) ?? trails[0];
  const points = trail.waypoints;
  const maxKm = points[points.length - 1].km || 1;
  const minEle = Math.min(...points.map((p) => p.ele)) - 40;
  const maxEle = Math.max(...points.map((p) => p.ele)) + 40;
  const eleSpan = Math.max(maxEle - minEle, 1);

  // Draw the profile at its real width, so that labels keep their size on phones.
  const profileRef = useRef<SVGSVGElement>(null);
  const [W, setWidth] = useState(720);
  useEffect(() => {
    const svg = profileRef.current;
    if (!svg) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(Math.min(Math.max(entry.contentRect.width, 220), 720)));
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);
  const H = 210;
  const PAD_X = 36;
  const PAD_TOP = 26;
  const PAD_BOTTOM = 34;
  const plotW = W - PAD_X * 2;
  const plotH = H - PAD_TOP - PAD_BOTTOM;

  const coords = points.map((p) => ({
    x: PAD_X + (p.km / maxKm) * plotW,
    y: PAD_TOP + plotH - ((p.ele - minEle) / eleSpan) * plotH,
    ...p,
  }));

  const lineD = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");
  const areaD = `${lineD} L${coords[coords.length - 1].x.toFixed(1)},${(PAD_TOP + plotH).toFixed(1)} L${coords[0].x.toFixed(1)},${(PAD_TOP + plotH).toFixed(1)} Z`;

  const activePoint = coords[Math.min(activePointIdx, coords.length - 1)];

  const handleSelectTrail = (id: string) => {
    setSelectedId(id);
    const next = trails.find((t) => t.id === id) ?? trails[0];
    setActivePointIdx(next.waypoints.length - 1);
  };

  return (
    <Section
      id="pateki"
      title={sectionsMeta.trailsTitle}
      lead={sectionsMeta.trailsLead}
    >
      <div className="trail-tabs" role="group" aria-label={trailsUi.tablistAria}>
        {trails.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === trail.id}
            className={`trail-tab ${item.id === trail.id ? "is-active" : ""}`}
            onClick={() => handleSelectTrail(item.id)}
          >
            <span className="trail-tab-name">{item.name}</span>
            <span className="mono trail-tab-meta">
              {item.distance} · {item.ascent} · {item.duration}
            </span>
          </button>
        ))}
      </div>

      <article className="trail-panel">
        <div className="trail-header">
          <div>
            <h3>{trail.name}</h3>
            <p className="trail-sub">{trail.subtitle}</p>
          </div>
          <dl className="trail-metrics">
            <div>
              <dt className="mono">{trailsUi.distanceLabel}</dt>
              <dd>{trail.distance}</dd>
            </div>
            <div>
              <dt className="mono">{trailsUi.ascentLabel}</dt>
              <dd>{trail.ascent}</dd>
            </div>
            <div>
              <dt className="mono">{trailsUi.durationLabel}</dt>
              <dd>{trail.duration}</dd>
            </div>
            <div>
              <dt className="mono">{trailsUi.terrainLabel}</dt>
              <dd>{trail.exposure}</dd>
            </div>
          </dl>
        </div>

        <p className="trail-summary">{trail.summary}</p>
        <p className="mono trail-start">
          {trailsUi.startPointPrefix} {trail.startPoint}
        </p>

        <div className="trail-actions">
          {onFocusTrailOnMap && trail.track && (
            <button
              type="button"
              className="btn-primary trail-action-btn"
              onClick={() => onFocusTrailOnMap(trail.id)}
            >
              {trailsUi.showOnMapBtn}
            </button>
          )}
          {/* Offer a download only for a route that has a recorded track. */}
          {trail.track && (
            <button
              type="button"
              className="btn-outline trail-action-btn"
              onClick={() => downloadTrailGpx(trail)}
            >
              {trailsUi.downloadGpxBtn}
            </button>
          )}
        </div>

        {/* Interactive Elevation Profile */}
        <div className="profile-box">
          <div className="profile-head">
            <span className="mono">{trailsUi.profileTitle}</span>
            <span className="mono profile-selected">
              {activePoint.name} · {activePoint.ele} {ui.meterUnit} · {activePoint.km.toFixed(1)} {ui.kmUnit}
            </span>
          </div>

          <svg
            ref={profileRef}
            className="profile-svg"
            viewBox={`0 0 ${W} ${H}`}
            role="group"
            aria-label={`${trailsUi.profileAriaPrefix} ${trail.name}`}
          >
            {[0, 0.5, 1].map((ratio) => {
              const y = PAD_TOP + plotH * (1 - ratio);
              const eleLabel = Math.round(minEle + eleSpan * ratio);
              return (
                <g key={ratio}>
                  <line
                    x1={PAD_X}
                    y1={y}
                    x2={W - PAD_X}
                    y2={y}
                    stroke="rgba(241, 234, 217, 0.16)"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <text x={4} y={y + 4} className="profile-axis">
                    {eleLabel}{ui.meterUnit}
                  </text>
                </g>
              );
            })}

            <path d={areaD} fill="rgba(240, 195, 109, 0.18)" />
            <path d={lineD} fill="none" stroke="#f0c36d" strokeWidth="2.4" />

            {coords.map((pt, idx) => {
              const isSelected = idx === activePointIdx;
              return (
                <g
                  key={pt.km}
                  className="profile-node"
                  tabIndex={0}
                  role="button"
                  aria-label={`${pt.name}, ${pt.ele} ${ui.meterUnit}, ${pt.km} ${ui.kmUnit}`}
                  onClick={() => setActivePointIdx(idx)}
                  onMouseEnter={() => setActivePointIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActivePointIdx(idx);
                    }
                  }}
                >
                  <circle cx={pt.x} cy={pt.y} r={14} fill="transparent" />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 6.5 : 4.5}
                    fill={isSelected ? "#e57c58" : "#18222c"}
                    stroke="#f1ead9"
                    strokeWidth="2"
                  />
                  {/* A narrow profile has room only for the first and last distance. */}
                  {(W >= 480 || idx === 0 || idx === coords.length - 1) && (
                    <text x={pt.x} y={H - 10} textAnchor="middle" className="profile-axis">
                      {pt.km.toFixed(1)} {ui.kmUnit}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          <p className="profile-note">
            <strong>{activePoint.name} ({activePoint.ele} {ui.meterUnit}):</strong> {activePoint.note}
          </p>
        </div>

        <ul className="trail-warnings">
          {trail.warnings.map((w) => (
            <li key={w} className="mono">
              ! {w}
            </li>
          ))}
        </ul>
      </article>
    </Section>
  );
}
