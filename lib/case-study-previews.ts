type CoverPreview = {
  kind: "desktop" | "mobile";
  scene: string;
  screen: string;
  alt: string;
  /** Frames that play one after another on hover, like a GIF: each changes the backdrop and the layout. */
  reel: ReelFrame[];
};

export type ReelFrame = {
  /** hero: one big screen · stack: three screens layered · zoom: a close crop · duo: two devices side by side */
  layout: "hero" | "stack" | "zoom" | "duo";
  bg: string;
  screens: string[];
  /** Point to zoom into, as percentages of the screen. */
  focus?: [number, number];
};

const shot = (slug: string) => (name: string) => `/case-studies/${slug}/${name}.webp`;
const S = shot("synqra"), O = shot("offstories"), N = shot("nomory"), Q = shot("quriz");

const PREVIEWS: Record<string, CoverPreview> = {
  synqra: {
    kind: "desktop",
    scene: "/case-studies/synqra/cover-scene.webp",
    screen: "/case-studies/synqra/ai-review.webp",
    alt: "Synqra’s AI review dashboard against a blue glass studio backdrop",
    reel: [
      { layout: "hero", bg: "linear-gradient(140deg, #eef2ff 0%, #b4c5ff 55%, #6d8bff 100%)", screens: [S("overview")] },
      { layout: "zoom", bg: "#ecebe7", screens: [S("ai-extracting")], focus: [50, 42] },
      { layout: "stack", bg: "radial-gradient(circle at 30% 20%, #ffffff, #e2e7f6 60%, #c6d0f2)", screens: [S("meeting-notes"), S("ai-review"), S("tasks-created")] },
      { layout: "duo", bg: "linear-gradient(160deg, #f6f3ec, #d8e1ff)", screens: [S("board"), S("mobile-flow")] },
    ],
  },
  offstories: {
    kind: "desktop",
    scene: "/case-studies/offstories/cover-scene.webp",
    screen: "/case-studies/offstories/dashboard.webp",
    alt: "OffStories’ wedding planning dashboard against a table dressed in ivory linen and flowers",
    reel: [
      { layout: "hero", bg: "linear-gradient(135deg, #fff4e8, #f7d3c7 55%, #dcc6f2)", screens: [O("checklist")] },
      { layout: "duo", bg: "#efeae4", screens: [O("dashboard"), O("mobile-dashboard")] },
      { layout: "zoom", bg: "linear-gradient(160deg, #fdf7ef, #f2dac9)", screens: [O("budget")], focus: [38, 38] },
      { layout: "stack", bg: "radial-gradient(circle at 70% 30%, #ffffff, #f2e4ef 60%, #e3cfe7)", screens: [O("guests"), O("timeline"), O("setup-2")] },
    ],
  },
  nomory: {
    kind: "mobile",
    scene: "/case-studies/nomory/cover-scene.webp",
    screen: "/case-studies/nomory/screen-today.webp",
    alt: "Nomory’s meal diary on a phone framed by coffee, toast and morning light",
    reel: [
      { layout: "duo", bg: "linear-gradient(160deg, #fff8ec, #ffd5ad 60%, #ffa274)", screens: [N("screen-calendar"), N("screen-meal")] },
      { layout: "zoom", bg: "#f1ece4", screens: [N("screen-today")], focus: [50, 30] },
      { layout: "stack", bg: "radial-gradient(circle at 50% 15%, #fffaf3, #fde4ca 60%, #f8c5a0)", screens: [N("screen-memories"), N("screen-add"), N("screen-search")] },
      { layout: "hero", bg: "linear-gradient(120deg, #f8f1e7, #e9e1d4)", screens: [N("screen-profile")] },
    ],
  },
  quriz: {
    kind: "mobile",
    scene: "/case-studies/quriz/cover-scene.webp",
    screen: "/case-studies/quriz/v3-home.webp",
    alt: "Quriz’s practice screen on a phone in a sunlit room with an ivory arch and patterned tiles",
    reel: [
      { layout: "stack", bg: "linear-gradient(180deg, #d3e8ff, #e7deff 60%, #ffdcf0)", screens: [Q("v3-quiz"), Q("v3-home"), Q("v3-progress")] },
      { layout: "zoom", bg: "#ebe9f2", screens: [Q("v3-badges")], focus: [50, 32] },
      { layout: "duo", bg: "radial-gradient(circle at 30% 30%, #fffbeb, #f8e8bb 50%, #e9d5a6)", screens: [Q("v3-profile"), Q("v3-setup")] },
      { layout: "hero", bg: "linear-gradient(150deg, #e6f1ff, #cbd7ff)", screens: [Q("v3-progress")] },
    ],
  },
};

export function caseStudyPreview(slug: string) {
  return PREVIEWS[slug];
}
