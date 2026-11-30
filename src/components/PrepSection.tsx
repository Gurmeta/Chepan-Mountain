import { useI18n } from "../i18n/I18nContext";
import Section from "./Section";

export default function PrepSection() {
  const { content } = useI18n();
  const { geologyLayers, nearbyMonasteries, preparationNotes, settlements, ui } = content;
  const { prepUi, sectionsMeta } = ui;

  const town = settlements.find((s) => s.kind === "town");
  const villages = settlements.filter((s) => s.kind === "village");

  return (
    <Section
      id="pat"
      title={sectionsMeta.prepTitle}
      lead={sectionsMeta.prepLead}
    >
      <ul className="prep-grid">
        {preparationNotes.map((item, idx) => (
          <li key={item.title} className="prep-card">
            <p className="mono prep-index">
              0{idx + 1} · {prepUi.tipLabel}
            </p>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>

      <div className="pat-group">
        <div className="pat-group-head">
          <p className="mono">{prepUi.geologyEyebrow}</p>
          <h3>{prepUi.geologyTitle}</h3>
        </div>
        <ul className="geology-grid">
          {geologyLayers.map((layer) => (
            <li key={layer.title} className="geology-card">
              <p className="mono">{layer.metric}</p>
              <h3>{layer.title}</h3>
              <p>{layer.summary}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="pat-access-grid">
        <div className="pat-access-card">
          <div className="pat-group-head">
            <p className="mono">{prepUi.accessEyebrow}</p>
            <h3>{prepUi.accessTitle}</h3>
          </div>

          {town && (
            <div className="settlement-town-box">
              <span className="settlement-badge mono">{prepUi.townBadge}</span>
              <div>
                <strong>{town.name}</strong>
                {town.note && <span className="mono"> — {town.note}</span>}
              </div>
            </div>
          )}

          <p className="mono pat-sub-label">{prepUi.villagesLabel}</p>
          <ul className="settlements">
            {villages.map((v) => (
              <li key={v.name} title={v.note}>
                {v.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="pat-access-card">
          <div className="pat-group-head">
            <p className="mono">{prepUi.monasteriesEyebrow}</p>
            <h3>{prepUi.monasteriesTitle}</h3>
          </div>
          <ul className="monastery-list">
            {nearbyMonasteries.map((m) => (
              <li key={m.name}>
                <strong>{m.name}</strong>
                <span className="mono">{m.location}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
