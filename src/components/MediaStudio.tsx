import { useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import Section from "./Section";

/** Moves focus to the player that replaces the pressed button. */
const focusOnMount = (frame: HTMLIFrameElement | null) => frame?.focus();

export default function MediaStudio() {
  const { content } = useI18n();
  const { youtubeVideos, ui } = content;
  const { mediaUi, sectionsMeta } = ui;
  // Nothing is requested from YouTube until the visitor asks for a video.
  const [loadedIds, setLoadedIds] = useState<string[]>([]);

  return (
    <Section
      id="kadri"
      title={sectionsMeta.mediaTitle}
      lead={sectionsMeta.mediaLead}
    >
      <div className="yt-showcase-grid">
        {youtubeVideos.map((vid, idx) => (
          <article key={vid.id} className="yt-card">
            <div className="yt-frame-wrap">
              {loadedIds.includes(vid.id) ? (
                <iframe
                  ref={focusOnMount}
                  src={`https://www.youtube-nocookie.com/embed/${vid.id}?rel=0&autoplay=1`}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="yt-load-btn"
                  aria-label={`${mediaUi.loadVideoBtn}: ${vid.title}`}
                  onClick={() => setLoadedIds((ids) => [...ids, vid.id])}
                >
                  <span>{mediaUi.loadVideoBtn}</span>
                  <small className="mono">{mediaUi.loadHint}</small>
                </button>
              )}
            </div>
            <div className="yt-card-body">
              <p className="mono">
                {mediaUi.videoLabel} 0{idx + 1} · {mediaUi.authorLabel} {vid.author}
              </p>
              <h3>{vid.title}</h3>
              <p>{vid.summary}</p>
              <a
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline yt-link-btn"
              >
                {mediaUi.watchYoutubeBtn}
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
