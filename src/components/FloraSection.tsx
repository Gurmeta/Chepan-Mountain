import { useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import CardDeck, { type DeckCardItem } from "./CardDeck";
import Section from "./Section";

const isBlooming = (bloom: { from: number; to: number }, month: number) =>
  month >= bloom.from && month <= bloom.to;

interface FloraSectionProps {
  onOpenPhoto: (latin: string) => void;
}

export default function FloraSection({ onOpenPhoto }: FloraSectionProps) {
  const { content } = useI18n();
  const { months, plants, ui } = content;
  const { floraUi, sectionsMeta } = ui;

  const [month, setMonth] = useState(() => new Date().getMonth() + 1);
  const [onlyBlooming, setOnlyBlooming] = useState(false);

  const bloomingCount = plants.filter((p) => isBlooming(p.bloom, month)).length;
  const monthName = months[month - 1];

  const visibleEntries = plants
    .map((plant) => ({ plant, on: isBlooming(plant.bloom, month) }))
    .filter((entry) => (onlyBlooming ? entry.on : true));

  const deckItems: DeckCardItem[] = visibleEntries.map(({ plant, on }) => ({
    id: plant.latin,
    name: plant.name,
    latin: plant.latin,
    eyebrow: `${plant.altitude} · ${plant.bloom.label}`,
    status: plant.status,
    habitat: plant.habitat,
    description: plant.description,
    image: plant.image,
    imageAlt: plant.imageAlt,
    dimmed: !on,
    extra: (
      <>
        <div className="bar" aria-hidden="true">
          {months.map((m, i) => (
            <span
              key={m}
              className={isBlooming(plant.bloom, i + 1) ? "bloom" : undefined}
            />
          ))}
        </div>
        <div className="card-bloom-row mono">
          <span>
            {floraUi.bloomRowPrefix} {plant.bloom.label}
          </span>
          <span className="status">{on ? floraUi.bloomingNow : floraUi.outOfSeason}</span>
        </div>
      </>
    ),
  }));

  return (
    <Section
      id="flora"
      title={sectionsMeta.floraTitle}
      lead={sectionsMeta.floraLead}
    >
      <div className="months">
        <div className="months-header">
          <label htmlFor="month">
            {floraUi.monthLabel} {monthName}
          </label>
          <div className="seg-filter" role="group" aria-label={floraUi.filterAria}>
            <button
              type="button"
              className={!onlyBlooming ? "is-on" : undefined}
              onClick={() => setOnlyBlooming(false)}
            >
              {floraUi.allBtn} ({plants.length})
            </button>
            <button
              type="button"
              className={onlyBlooming ? "is-on" : undefined}
              onClick={() => setOnlyBlooming(true)}
            >
              {floraUi.bloomingInPrefix} {monthName.toLowerCase()} ({bloomingCount})
            </button>
          </div>
        </div>

        <input
          id="month"
          type="range"
          min={1}
          max={12}
          value={month}
          aria-valuetext={monthName}
          onChange={(e) => setMonth(Number(e.target.value))}
        />
        <div className="ticks mono" aria-hidden="true">
          {months.map((name, i) => (
            <span key={name} className={i === month - 1 ? "on" : undefined}>
              {name[0]}
            </span>
          ))}
        </div>
        <p className="count" aria-live="polite">
          {bloomingCount === 0
            ? floraUi.dormantNotice(monthName)
            : floraUi.bloomingCount(bloomingCount, plants.length)}
        </p>
      </div>

      {deckItems.length === 0 ? (
        <div className="empty-state">
          <p>{floraUi.emptyNotice(monthName)}</p>
          <button type="button" onClick={() => setOnlyBlooming(false)}>
            {floraUi.showAllBtn}
          </button>
        </div>
      ) : (
        <CardDeck
          items={deckItems}
          onOpenLightbox={onOpenPhoto}
          ariaLabel={floraUi.deckAria}
        />
      )}
    </Section>
  );
}
