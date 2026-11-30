import type { ReactNode } from "react";
import type { sections } from "../content/bg";

interface SectionProps {
  id: (typeof sections)[number]["id"];
  title: string;
  lead: string;
  backdrop?: ReactNode;
  children?: ReactNode;
}

export default function Section({ id, title, lead, backdrop, children }: SectionProps) {
  return (
    <section
      id={id}
      className={backdrop ? "section section-with-backdrop" : "section"}
      aria-labelledby={`${id}-title`}
    >
      {backdrop}
      <div className={backdrop ? "section-inner" : undefined}>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </section>
  );
}
