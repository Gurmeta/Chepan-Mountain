import { useEffect, useState } from "react";
import type { AnimalGroupKey } from "../content/types";
import { useI18n } from "../i18n/I18nContext";
import { CONTOURS } from "../lib/contours";
import CardDeck, { type DeckCardItem } from "./CardDeck";
import Section from "./Section";

interface FaunaSectionProps {
  onOpenPhoto: (latin: string) => void;
}

const GROUP_KEYS: AnimalGroupKey[] = ["all", "birds", "mammals", "reptiles", "invertebrates"];

export default function FaunaSection({ onOpenPhoto }: FaunaSectionProps) {
  const { content } = useI18n();
  const { animals, ui } = content;
  const { faunaUi, sectionsMeta } = ui;

  const [groupKey, setGroupKey] = useState<AnimalGroupKey>("all");

  // Pause the decorative contour animation while it is off screen.
  useEffect(() => {
    const svg = document.querySelector<SVGSVGElement>("#fauna .geology-contours");
    if (!svg || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      svg.classList.toggle("is-paused", !entry.isIntersecting);
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  const visibleAnimals =
    groupKey === "all" ? animals : animals.filter((item) => item.groupKey === groupKey);

  const deckItems: DeckCardItem[] = visibleAnimals.map((animal) => ({
    id: animal.latin,
    name: animal.name,
    latin: animal.latin,
    eyebrow: `${animal.group} · ${animal.altitude}`,
    status: animal.status,
    habitat: animal.habitat,
    description: animal.description,
    image: animal.image,
    imageAlt: animal.imageAlt,
    extra: (
      <div className="fauna-meta-bar mono">
        <span>
          {faunaUi.altitudePrefix} {animal.altitude}
        </span>
        <span>
          {faunaUi.observationPrefix} {animal.season}
        </span>
      </div>
    ),
  }));

  return (
    <Section
      id="fauna"
      title={sectionsMeta.faunaTitle}
      lead={sectionsMeta.faunaLead}
      backdrop={
        <svg
          className="geology-contours"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {CONTOURS.map((ring, i) => (
            <path
              key={ring.d}
              d={ring.d}
              className={ring.major ? "major" : undefined}
              style={{ animationDelay: `${i * -0.45}s` }}
            />
          ))}
        </svg>
      }
    >
      <div className="fauna-filter-row">
        <span className="mono">{faunaUi.filterLabel}</span>
        <div className="seg-filter" role="group" aria-label={faunaUi.filterAria}>
          {GROUP_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={groupKey === key ? "is-on" : undefined}
              onClick={() => setGroupKey(key)}
            >
              {faunaUi.groups[key]} (
              {key === "all"
                ? animals.length
                : animals.filter((a) => a.groupKey === key).length}
              )
            </button>
          ))}
        </div>
      </div>

      <CardDeck
        items={deckItems}
        onOpenLightbox={onOpenPhoto}
        ariaLabel={faunaUi.deckAria}
      />
    </Section>
  );
}
