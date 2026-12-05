type CoverPreview = {
  kind: "desktop" | "mobile";
  scene: string;
  screen: string;
  alt: string;
  /** More real screens that play one after another on the device on hover, like a GIF. */
  extras: string[];
};

const PREVIEWS: Record<string, CoverPreview> = {
  synqra: {
    kind: "desktop",
    scene: "/case-studies/synqra/cover-scene.webp",
    screen: "/case-studies/synqra/ai-review.webp",
    alt: "Synqra’s AI review dashboard against a blue glass studio backdrop",
    extras: ["meeting-notes", "ai-extracting", "tasks-created", "board"].map((n) => `/case-studies/synqra/${n}.webp`),
  },
  offstories: {
    kind: "desktop",
    scene: "/case-studies/offstories/cover-scene.webp",
    screen: "/case-studies/offstories/dashboard.webp",
    alt: "OffStories’ wedding planning dashboard against a table dressed in ivory linen and flowers",
    extras: ["checklist", "budget", "guests", "timeline"].map((n) => `/case-studies/offstories/${n}.webp`),
  },
  nomory: {
    kind: "mobile",
    scene: "/case-studies/nomory/cover-scene.webp",
    screen: "/case-studies/nomory/screen-today.webp",
    alt: "Nomory’s meal diary on a phone framed by coffee, toast and morning light",
    extras: ["screen-calendar", "screen-meal", "screen-memories", "screen-add"].map((n) => `/case-studies/nomory/${n}.webp`),
  },
  quriz: {
    kind: "mobile",
    scene: "/case-studies/quriz/cover-scene.webp",
    screen: "/case-studies/quriz/v3-home.webp",
    alt: "Quriz’s practice screen on a phone in a sunlit room with an ivory arch and patterned tiles",
    extras: ["v3-quiz", "v3-progress", "v3-badges", "v3-profile"].map((n) => `/case-studies/quriz/${n}.webp`),
  },
};

export function caseStudyPreview(slug: string) {
  return PREVIEWS[slug];
}
