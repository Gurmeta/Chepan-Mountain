export type Locale = "bg" | "uk" | "en" | "he";

export interface TrailWaypoint {
  km: number;
  ele: number;
  lat: number;
  lon: number;
  name: string;
  note: string;
}

export interface Trail {
  id: string;
  name: string;
  subtitle: string;
  distance: string;
  ascent: string;
  duration: string;
  difficulty: string;
  exposure: string;
  startPoint: string;
  summary: string;
  warnings: string[];
  waypoints: TrailWaypoint[];
  track?: Array<{ lat: number; lon: number; ele: number }>;
}

export interface Plant {
  name: string;
  latin: string;
  bloom: { from: number; to: number; label: string };
  altitude: string;
  status: string;
  habitat: string;
  description: string;
  image: string;
  imageAlt: string;
}

export type AnimalGroupKey = "all" | "birds" | "mammals" | "reptiles" | "invertebrates";

export interface Animal {
  name: string;
  latin: string;
  groupKey: Exclude<AnimalGroupKey, "all">;
  group: string;
  altitude: string;
  season: string;
  status: string;
  habitat: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface PanoramaLandmark {
  id: string;
  name: string;
  range: string;
  azimuth: number;
  cardinal: string;
  distanceKm: number;
  elevationM: number;
  note: string;
  visibility: string;
}

export interface YoutubeVideo {
  id: string;
  url: string;
  title: string;
  author: string;
  summary: string;
}

export interface GeologyLayer {
  title: string;
  metric: string;
  summary: string;
}

export interface HistoryEvent {
  when: string;
  what: string;
}

export interface Settlement {
  name: string;
  kind: "town" | "village";
  note?: string;
}

export interface PreparationNote {
  title: string;
  detail: string;
}

export interface NearbyMonastery {
  name: string;
  location: string;
}

export interface UiStrings {
  pageTitle: string;
  pageDescription: string;
  skipToContent: string;
  languageLabel: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  navAriaLabel: string;
  walkerElevationPrefix: string;
  meterUnit: string;
  kmUnit: string;
  sectionsMeta: {
    trailsTitle: string;
    trailsLead: string;
    floraTitle: string;
    floraLead: string;
    faunaTitle: string;
    faunaLead: string;
    historyTitle: string;
    historyLead: string;
    mapTitle: string;
    mapLead: string;
    mediaTitle: string;
    mediaLead: string;
    prepTitle: string;
    prepLead: string;
  };
  trailsUi: {
    tablistAria: string;
    distanceLabel: string;
    ascentLabel: string;
    durationLabel: string;
    terrainLabel: string;
    startPointPrefix: string;
    showOnMapBtn: string;
    downloadGpxBtn: string;
    profileTitle: string;
    profileAriaPrefix: string;
  };
  floraUi: {
    monthLabel: string;
    filterAria: string;
    allBtn: string;
    bloomingInPrefix: string;
    dormantNotice: (monthName: string) => string;
    bloomingCount: (count: number, total: number) => string;
    emptyNotice: (monthName: string) => string;
    showAllBtn: string;
    bloomRowPrefix: string;
    bloomingNow: string;
    outOfSeason: string;
    deckAria: string;
  };
  faunaUi: {
    filterLabel: string;
    filterAria: string;
    groups: Record<AnimalGroupKey, string>;
    altitudePrefix: string;
    observationPrefix: string;
    deckAria: string;
  };
  deckUi: {
    zoomBtn: string;
    zoomAriaPrefix: string;
    habitatPrefix: string;
    prevBtn: string;
    nextBtn: string;
    hint: string;
    railAria: string;
    /** Marks pictures that are not photographs. */
    illustrationBadge: string;
  };
  lightboxUi: {
    closeBtn: string;
    closeAria: string;
    prevBtn: string;
    nextBtn: string;
  };
  mapUi: {
    trailSwitcherAria: string;
    iframeTitle: string;
    loadBtn: string;
    basemapsHint: string;
    fullscreenLink: string;
  };
  compassUi: {
    eyebrow: string;
    title: string;
    lead: string;
    ariaLabel: (deg: number, name: string) => string;
    cardinals: { n: string; e: string; s: string; w: string };
    azimuthSliderLabel: string;
    azimuthWord: string;
    elevationSuffix: string;
    visibilityPrefix: string;
    prevLandmarkBtn: string;
    nextLandmarkBtn: string;
    listAria: string;
  };
  mediaUi: {
    videoLabel: string;
    authorLabel: string;
    watchYoutubeBtn: string;
    loadVideoBtn: string;
    loadHint: string;
  };
  /** Labels drawn on the animated background. */
  stageAnchors: string[];
  prepUi: {
    tipLabel: string;
    geologyEyebrow: string;
    geologyTitle: string;
    accessEyebrow: string;
    accessTitle: string;
    townBadge: string;
    villagesLabel: string;
    monasteriesEyebrow: string;
    monasteriesTitle: string;
  };
  footer: {
    ideaAttribution: string;
    rightsReserved: string;
  };
}

export interface SiteContent {
  sections: ReadonlyArray<{ id: string; label: string }>;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    facts: Array<{ value: string; label: string }>;
  };
  trails: Trail[];
  months: string[];
  plants: Plant[];
  animals: Animal[];
  panoramaLandmarks: PanoramaLandmark[];
  youtubeVideos: YoutubeVideo[];
  geologyLayers: GeologyLayer[];
  history: HistoryEvent[];
  settlements: Settlement[];
  preparationNotes: PreparationNote[];
  nearbyMonasteries: NearbyMonastery[];
  ui: UiStrings;
}
