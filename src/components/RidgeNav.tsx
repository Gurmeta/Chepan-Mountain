import { useEffect, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { RIDGE_AREA, RIDGE_LINE, ridgeElevation, ridgeProgress, ridgeY, stationX } from "../lib/ridge";

/** Navigation docked at the bottom: a ridge profile that doubles as a scroll indicator. */
export default function RidgeNav() {
  const { content } = useI18n();
  const { sections, ui } = content;
  const [{ x, current }, setProgress] = useState({ x: 0, current: 0 });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const tops = sections.map(({ id }) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const target = sections.findIndex(({ id }) => `#${id}` === window.location.hash);
      setProgress(ridgeProgress(window.scrollY, tops, max, target));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [sections]);

  return (
    <nav className="dock" aria-label={ui.navAriaLabel}>
      <div className="track">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="ridge-area" d={RIDGE_AREA} />
          <path className="ridge-line" d={RIDGE_LINE} />
        </svg>
        <span
          className="walker"
          style={{ left: `${x / 10}%`, top: `${ridgeY(x)}%` }}
          title={`${ui.walkerElevationPrefix} ~${ridgeElevation(x)} ${ui.meterUnit}`}
          aria-hidden="true"
        />
        <ol>
          {sections.map(({ id, label }, i) => {
            const sx = stationX(i, sections.length);
            return (
              <li key={id} style={{ left: `${sx / 10}%`, top: `${ridgeY(sx)}%` }}>
                <a
                  className="station"
                  href={`#${id}`}
                  aria-label={label}
                  aria-current={i === current ? "location" : undefined}
                >
                  <span className="station-dot">{i + 1}</span>
                  <span className="station-label">{label}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="dock-current mono" aria-hidden="true">
        {sections[current]?.label}
      </p>
    </nav>
  );
}
