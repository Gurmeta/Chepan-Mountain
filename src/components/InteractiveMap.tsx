import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";

interface InteractiveMapProps {
  focusedTrailId?: string | null;
  focusRequestTick?: number;
  onSelectTrail?: (trailId: string) => void;
}

export default function InteractiveMap({
  focusedTrailId,
  focusRequestTick = 0,
  onSelectTrail,
}: InteractiveMapProps) {
  const { locale, content } = useI18n();
  const { trails, ui } = content;
  const { mapUi } = ui;

  const [active, setActive] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const targetTrail = focusedTrailId || trails[0].id;
  const mapUrl = `${import.meta.env.BASE_URL}map/index.html?trail=${encodeURIComponent(targetTrail)}&lang=${encodeURIComponent(locale)}`;

  useEffect(() => {
    if (focusRequestTick > 0) {
      setActive(true);
    }
  }, [focusRequestTick]);

  useEffect(() => {
    if (active && focusedTrailId) {
      frameRef.current?.contentWindow?.postMessage(
        { type: "focus-trail", trailId: focusedTrailId },
        window.location.origin,
      );
    }
  }, [active, focusedTrailId, focusRequestTick]);

  useEffect(() => {
    if (active) {
      frameRef.current?.contentWindow?.postMessage(
        { type: "set-lang", lang: locale },
        window.location.origin,
      );
    }
  }, [active, locale]);

  useEffect(() => {
    if (active && focusRequestTick > 0) {
      frameRef.current?.focus();
    }
  }, [active, focusRequestTick]);

  return (
    <>
      <div className="map-trail-switcher" role="group" aria-label={mapUi.trailSwitcherAria}>
        {trails
          .filter((t) => t.track)
          .map((t) => {
            const isCurrent = targetTrail === t.id;
            return (
              <button
                key={t.id}
                type="button"
                className={`map-trail-chip ${isCurrent ? "is-on" : ""}`}
                onClick={() => {
                  onSelectTrail?.(t.id);
                  setActive(true);
                }}
              >
                {t.name.split(":")[0].split("–")[0].trim()} · {t.distance.split("(")[0].trim()}
              </button>
            );
          })}
      </div>

      <div className="map-frame">
        {active ? (
          <iframe
            ref={frameRef}
            src={mapUrl}
            title={mapUi.iframeTitle}
            allow="fullscreen"
            onLoad={() => {
              frameRef.current?.contentWindow?.postMessage(
                { type: "set-lang", lang: locale },
                window.location.origin,
              );
              if (focusedTrailId) {
                frameRef.current?.contentWindow?.postMessage(
                  { type: "focus-trail", trailId: focusedTrailId },
                  window.location.origin,
                );
              }
            }}
          />
        ) : (
          <button type="button" onClick={() => setActive(true)}>
            <span>{mapUi.loadBtn}</span>
            <small className="mono">{mapUi.basemapsHint}</small>
          </button>
        )}
      </div>
      <p>
        <a href={mapUrl} target="_blank" rel="noopener">
          {mapUi.fullscreenLink}
        </a>
      </p>
    </>
  );
}
