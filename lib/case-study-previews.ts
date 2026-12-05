/**
 * Shot-style covers, in the spirit of a Dribbble shot: real screens laid out cleanly on a
 * backdrop that belongs to the study. Apps show three phone screens in a row; web products
 * show a browser window, with the phone version overlapping it.
 */
type CoverPreview = {
  layout: "trio" | "web";
  /** CSS background for the backdrop. */
  bg: string;
  /** Optional photo behind the screens, softened so the UI stays the subject. */
  photo?: string;
  /** trio: three phone screens, left to right. web: the desktop screen, then an optional phone screen. */
  screens: string[];
  alt: string;
};

const at = (slug: string) => (name: string) => `/case-studies/${slug}/${name}.webp`;
const S = at("synqra"), O = at("offstories"), N = at("nomory"), Q = at("quriz"), J = at("jeam");

const PREVIEWS: Record<string, CoverPreview> = {
  synqra: {
    layout: "web",
    bg: "radial-gradient(120% 90% at 20% 0%, #8fb2ff 0%, #3d63f0 45%, #1c2fa8 100%)",
    screens: [S("ai-review"), S("mobile-flow")],
    alt: "Synqra’s AI review in a browser window with the mobile flow beside it, on a cobalt blue gradient",
  },
  offstories: {
    layout: "web",
    bg: "linear-gradient(150deg, #ffe7cf 0%, #f6b48f 48%, #e48a74 100%)",
    screens: [O("dashboard"), O("mobile-dashboard")],
    alt: "The OffStories wedding dashboard in a browser window with the phone version beside it, on a warm peach gradient",
  },
  nomory: {
    layout: "trio",
    bg: "#efe7dc",
    photo: "/case-studies/nomory/cover-scene.webp",
    screens: [N("screen-calendar"), N("screen-today"), N("screen-meal")],
    alt: "Three Nomory screens, calendar, today and a meal entry, over a morning breakfast table",
  },
  quriz: {
    layout: "trio",
    bg: "linear-gradient(160deg, #dcecff 0%, #e9e1ff 55%, #fde3f1 100%)",
    screens: [Q("v3-quiz"), Q("v3-home"), Q("v3-progress")],
    alt: "Three Quriz screens, a quiz question, the home screen and progress, on a soft sky to lilac gradient",
  },
  jeam: {
    layout: "trio",
    bg: "#ececef",
    screens: [J("home"), J("running"), J("achievement")],
    alt: "Three Jeam screens, home, a live run and the run summary, on a light grey backdrop",
  },
};

export function caseStudyPreview(slug: string) {
  return PREVIEWS[slug];
}
