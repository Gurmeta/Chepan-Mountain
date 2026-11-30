import { useRef, useState, type PointerEvent } from "react";
import { useI18n } from "../i18n/I18nContext";
import { CONTOURS } from "../lib/contours";
import LanguageSwitcher from "./LanguageSwitcher";

interface HeroProps {
  onConfigureVideo: () => void;
}

export default function Hero({ onConfigureVideo }: HeroProps) {
  const { content } = useI18n();
  const { hero, ui } = content;
  const svgRef = useRef<SVGSVGElement>(null);
  const [activeRing, setActiveRing] = useState(-1);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const svg = svgRef.current;
    const matrix = svg?.getScreenCTM();
    if (!svg || !matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const rings = Array.from(svg.querySelectorAll("path"));
    setActiveRing(rings.reduce((hit, ring, i) => (ring.isPointInFill(point) ? i : hit), -1));
  };

  return (
    <section
      id="bilo"
      className="hero hero-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActiveRing(-1)}
    >
      {/* Topographic Contour Lines */}
      <svg
        ref={svgRef}
        className="contours contours-dark"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {CONTOURS.map((ring, i) => (
          <path
            key={ring.d}
            d={ring.d}
            className={i === activeRing ? "active" : ring.major ? "major" : undefined}
          />
        ))}
      </svg>

      <div className="hero-text hero-text-light">
        <LanguageSwitcher className="hero-lang-bar" />
        <p className="mono hero-eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="lead hero-lead">{hero.lead}</p>
        <ul className="facts facts-light">
          {hero.facts.map((fact) => (
            <li key={fact.label}>
              <strong>{fact.value}</strong>
              <span className="mono">{fact.label}</span>
            </li>
          ))}
        </ul>
        <div className="hero-actions">
          <a href="#pateki" className="btn-primary">
            {ui.heroCtaPrimary}
          </a>
          <button type="button" className="btn-ghost" onClick={onConfigureVideo}>
            {ui.heroCtaSecondary}
          </button>
        </div>
      </div>
    </section>
  );
}
