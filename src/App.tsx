import { useMemo, useState } from "react";
import BackgroundStage from "./components/BackgroundStage";
import FaunaSection from "./components/FaunaSection";
import FloraSection from "./components/FloraSection";
import Hero from "./components/Hero";
import ImageLightbox, { type LightboxItem } from "./components/ImageLightbox";
import InteractiveMap from "./components/InteractiveMap";
import MediaStudio from "./components/MediaStudio";
import PanoramaCompass from "./components/PanoramaCompass";
import PrepSection from "./components/PrepSection";
import RidgeNav from "./components/RidgeNav";
import Section from "./components/Section";
import SiteFooter from "./components/SiteFooter";
import Trails from "./components/Trails";
import { useI18n } from "./i18n/I18nContext";

export default function App() {
  const { content } = useI18n();
  const { plants, animals, trails, history, ui } = content;
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [focusedTrailId, setFocusedTrailId] = useState<string>(trails[0].id);
  const [focusRequestTick, setFocusRequestTick] = useState<number>(0);

  const videoSrc = `${import.meta.env.BASE_URL}media/hero.mp4`;

  const lightboxItems: LightboxItem[] = useMemo(
    () => [
      ...plants.map((p) => ({
        name: p.name,
        latin: p.latin,
        badge: `${p.altitude} · ${p.bloom.label}`,
        status: p.status,
        description: p.description,
        image: p.image,
        imageAlt: p.imageAlt,
      })),
      ...animals.map((a) => ({
        name: a.name,
        latin: a.latin,
        badge: `${a.group} · ${a.altitude} · ${a.season}`,
        status: a.status,
        description: a.description,
        image: a.image,
        imageAlt: a.imageAlt,
      })),
    ],
    [plants, animals],
  );

  const openSpeciesByLatin = (latin: string) => {
    const idx = lightboxItems.findIndex((item) => item.latin === latin);
    if (idx !== -1) {
      setLightboxIdx(idx);
    }
  };

  const handleConfigureVideo = () => {
    document.getElementById("kadri")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFocusTrailOnMap = (trailId: string) => {
    setFocusedTrailId(trailId);
    setFocusRequestTick((n) => n + 1);
    document.getElementById("karta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <a className="skip" href="#content">
        {ui.skipToContent}
      </a>
      <BackgroundStage
        videoSrc={videoSrc}
        scrimOpacity={0.48}
        blurPx={3}
        meshIntensity={0.75}
      />
      <RidgeNav />
      <main id="content" className="page-foreground" tabIndex={-1}>
        <Hero onConfigureVideo={handleConfigureVideo} />

        <Trails onFocusTrailOnMap={handleFocusTrailOnMap} />

        <FloraSection onOpenPhoto={openSpeciesByLatin} />

        <FaunaSection onOpenPhoto={openSpeciesByLatin} />

        <Section
          id="vreme"
          title={ui.sectionsMeta.historyTitle}
          lead={ui.sectionsMeta.historyLead}
        >
          <ol className="timeline">
            {history.map((event) => (
              <li key={event.when}>
                <h3>{event.when}</h3>
                <p>{event.what}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="karta"
          title={ui.sectionsMeta.mapTitle}
          lead={ui.sectionsMeta.mapLead}
        >
          <InteractiveMap
            focusedTrailId={focusedTrailId}
            focusRequestTick={focusRequestTick}
            onSelectTrail={setFocusedTrailId}
          />
          <PanoramaCompass />
        </Section>

        <MediaStudio />

        <PrepSection />

        <SiteFooter />
      </main>

      <ImageLightbox
        items={lightboxItems}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </>
  );
}
