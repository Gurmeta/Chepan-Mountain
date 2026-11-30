import { useEffect, useRef } from "react";
import { illustrationImages } from "../content/media";
import { useI18n } from "../i18n/I18nContext";

export interface LightboxItem {
  name: string;
  latin: string;
  badge: string;
  status: string;
  description: string;
  image: string;
  imageAlt: string;
}

interface ImageLightboxProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export default function ImageLightbox({
  items,
  index,
  onClose,
  onSelect,
}: ImageLightboxProps) {
  const { content } = useI18n();
  const { lightboxUi, deckUi } = content.ui;

  const panelRef = useRef<HTMLDivElement>(null);
  const isOpen = index !== null;

  // Move focus into the dialog and give it back to the opener on close.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector("button")?.focus();
    return () => opener?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const buttons = panelRef.current?.querySelectorAll("button");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        const inside = panelRef.current?.contains(document.activeElement);
        if (e.shiftKey && (!inside || document.activeElement === first)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
          e.preventDefault();
          first.focus();
        }
      }
      if (e.key === "ArrowRight") onSelect((index + 1) % items.length);
      if (e.key === "ArrowLeft") onSelect((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, items.length, onClose, onSelect]);

  if (index === null) return null;
  const item = items[index];
  if (!item) return null;
  const isIllustration = illustrationImages.has(item.image);

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} (${item.latin})`}
      onClick={onClose}
    >
      <div ref={panelRef} className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-top">
          <div>
            <h3>{item.name}</h3>
            <p className="mono">
              <i>{item.latin}</i> · {item.badge} · {item.status}
            </p>
          </div>
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label={lightboxUi.closeAria}
          >
            {lightboxUi.closeBtn}
          </button>
        </div>

        <div className="lightbox-media">
          <img
            src={item.image}
            alt={isIllustration ? `${deckUi.illustrationBadge}: ${item.imageAlt}` : item.imageAlt}
            referrerPolicy="no-referrer"
          />
          {isIllustration && (
            <span className="illustration-badge mono" aria-hidden="true">
              {deckUi.illustrationBadge}
            </span>
          )}
        </div>

        <div className="lightbox-foot">
          <p>{item.description}</p>
          <div className="lightbox-nav">
            <button
              type="button"
              onClick={() => onSelect((index - 1 + items.length) % items.length)}
            >
              {lightboxUi.prevBtn}
            </button>
            <span className="mono">
              {index + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => onSelect((index + 1) % items.length)}
            >
              {lightboxUi.nextBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
