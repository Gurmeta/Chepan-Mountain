import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { illustrationImages } from "../content/media";
import { useI18n } from "../i18n/I18nContext";

export interface DeckCardItem {
  id: string;
  name: string;
  latin: string;
  eyebrow: string;
  status: string;
  habitat: string;
  description: string;
  image: string;
  imageAlt: string;
  dimmed?: boolean;
  extra?: ReactNode;
}

interface CardDeckProps {
  items: DeckCardItem[];
  onOpenLightbox: (id: string) => void;
  ariaLabel: string;
}

export default function CardDeck({ items, onOpenLightbox, ariaLabel }: CardDeckProps) {
  const { content } = useI18n();
  const { deckUi } = content.ui;

  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const dragStartX = useRef<number | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    if (activeIdx >= items.length) {
      setActiveIdx(0);
    }
  }, [activeIdx, items.length]);

  if (items.length === 0) return null;

  const safeIdx = Math.min(activeIdx, items.length - 1);
  const total = items.length;

  const step = (delta: number) => {
    setDirection(delta >= 0 ? "next" : "prev");
    setActiveIdx((curr) => (curr + delta + total) % total);
  };

  const jumpTo = (targetIdx: number) => {
    if (targetIdx === safeIdx) return;
    setDirection(targetIdx > safeIdx ? "next" : "prev");
    setActiveIdx(targetIdx);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragged.current = false;
    if (e.button !== 0 || (e.target as HTMLElement).closest("button, a")) return;
    dragStartX.current = e.clientX;
  };

  // Capture only once it is a drag, so that the release is received outside the
  // deck too, while a plain click still reaches the card under the cursor.
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || dragged.current) return;
    if (Math.abs(e.clientX - dragStartX.current) > 8) {
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 42) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <div
      className="deck-layout"
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="deck-stage-wrap">
        <div
          className={`deck-stage is-${direction}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onClickCapture={(e) => {
            // The click that ends a drag must not bring the dragged card back.
            if (dragged.current && e.detail > 0) e.stopPropagation();
            dragged.current = false;
          }}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
          }}
        >
          {items.map((item, idx) => {
            const rel = (idx - safeIdx + total) % total;
            const isFront = rel === 0;
            const isBack = rel > 0 && rel <= 3;
            const isOutgoing = !isFront && !isBack && rel === total - 1;

            let layerClass = "is-hidden";
            if (isFront) layerClass = "is-front";
            else if (rel === 1) layerClass = "is-stack-1";
            else if (rel === 2) layerClass = "is-stack-2";
            else if (rel === 3) layerClass = "is-stack-3";
            else if (isOutgoing) layerClass = "is-back-edge";

            return (
              <article
                key={item.id}
                className={`deck-card ${layerClass} ${item.dimmed ? "is-dimmed" : ""}`}
                aria-hidden={!isFront}
                onClick={() => {
                  if (!isFront && isBack) {
                    jumpTo(idx);
                  }
                }}
              >
                <div className="deck-card-media">
                  <img
                    src={item.image}
                    alt={
                      illustrationImages.has(item.image)
                        ? `${deckUi.illustrationBadge}: ${item.imageAlt}`
                        : item.imageAlt
                    }
                    loading={idx < 2 ? "eager" : "lazy"}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <div className="deck-card-media-fallback mono" aria-hidden="true">
                    {item.name}
                  </div>
                  {illustrationImages.has(item.image) && (
                    <span className="illustration-badge mono" aria-hidden="true">
                      {deckUi.illustrationBadge}
                    </span>
                  )}
                  {isFront && (
                    <button
                      type="button"
                      className="card-photo-zoom mono"
                      onClick={() => onOpenLightbox(item.id)}
                      aria-label={`${deckUi.zoomAriaPrefix} ${item.name}`}
                    >
                      {deckUi.zoomBtn}
                    </button>
                  )}
                </div>

                <div className="deck-card-body">
                  <p className="mono deck-eyebrow">{item.eyebrow}</p>
                  <h3>{item.name}</h3>
                  <p className="mono card-latin">
                    <i>{item.latin}</i> · {item.status}
                  </p>
                  <p className="card-desc">{item.description}</p>
                  <p className="mono card-habitat">
                    {deckUi.habitatPrefix} {item.habitat}
                  </p>
                  {item.extra}
                </div>
              </article>
            );
          })}
        </div>

        <div className="deck-controls">
          <button type="button" className="deck-btn" onClick={() => step(-1)}>
            {deckUi.prevBtn}
          </button>
          <span className="mono deck-counter">
            {String(safeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {deckUi.hint}
          </span>
          <button type="button" className="deck-btn deck-btn-primary" onClick={() => step(1)}>
            {deckUi.nextBtn}
          </button>
        </div>
      </div>

      <ul className="deck-rail" aria-label={deckUi.railAria}>
        {items.map((item, idx) => {
          const active = idx === safeIdx;
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`deck-rail-item ${active ? "is-active" : ""} ${item.dimmed ? "is-dimmed" : ""}`}
                onClick={() => jumpTo(idx)}
                aria-current={active ? "true" : undefined}
              >
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <span>
                  <strong>{item.name}</strong>
                  <em className="mono">{item.latin}</em>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
