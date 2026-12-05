/**
 * Plays a short "open the book" moment before an article loads: the clicked jacket lifts to
 * the middle of the screen, its front cover swings open on the spine to show the title page,
 * then the page settles into the site background while the article route takes over.
 *
 * Built imperatively on document.body so it survives the shelf unmounting during navigation.
 */
export type BookOpenData = {
  title: string;
  subtitle: string;
  meta: string;
  cloth: string;
  ink: string;
};

const EASE = "cubic-bezier(.22, 1, .36, 1)";

function el(tag: string, className: string, text?: string) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function openBook(source: HTMLElement, data: BookOpenData, navigate: () => void) {
  if (typeof window === "undefined" || document.querySelector(".ob-stage")) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof source.animate !== "function") {
    navigate();
    return;
  }

  const rect = source.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  // Final size: tall enough to read the title page, and the open spread still fits the width.
  const ratio = rect.width / rect.height;
  let h = Math.min(vh * 0.64, 480);
  let w = h * ratio;
  if (w * 2 > vw - 32) {
    w = (vw - 32) / 2;
    h = w / ratio;
  }
  const s = rect.width / w;
  const bg = getComputedStyle(document.body).backgroundColor || "#fff";

  const stage = el("div", "ob-stage");
  stage.setAttribute("aria-hidden", "true");
  const veil = el("div", "ob-veil");
  veil.style.background = bg;
  const book = el("div", "ob-book");
  book.style.width = `${w}px`;
  book.style.height = `${h}px`;
  book.style.setProperty("--book-cloth", data.cloth);
  book.style.setProperty("--book-ink", data.ink);

  const page = el("div", "ob-page");
  page.append(
    el("span", "ob-page-kicker", "Hisyam Fakhrudin"),
    el("span", "ob-page-title", data.title),
    ...(data.subtitle ? [el("span", "ob-page-sub", data.subtitle)] : []),
    el("span", "ob-page-rule"),
    el("span", "ob-page-meta", data.meta),
  );
  const stack = el("div", "ob-edges");

  const cover = el("div", "ob-cover");
  const front = el("div", "ob-cover-front");
  front.append(el("span", "ob-cover-title", data.title), el("span", "ob-cover-author", "Hisyam Fakhrudin"));
  const back = el("div", "ob-cover-back");
  cover.append(front, back);

  book.append(stack, page, cover);
  stage.append(veil, book);
  document.body.append(stage);
  source.style.visibility = "hidden";

  const closedX = vw / 2 - w / 2;
  const openX = vw / 2;
  const y = vh / 2 - h / 2;
  const at = (x: number, yy: number, scale: number, tilt = 0) =>
    `translate3d(${x}px, ${yy}px, 0) scale(${scale}) rotateY(${tilt}deg)`;

  const lift = book.animate(
    [
      { transform: at(rect.left, rect.top, s) },
      { transform: at(closedX, y, 1, -8), offset: 0.85 },
      { transform: at(closedX, y, 1, 0) },
    ],
    { duration: 520, easing: EASE, fill: "forwards" },
  );
  veil.animate([{ opacity: 0 }, { opacity: 0.86 }], { duration: 520, easing: "ease-out", fill: "forwards" });

  let navigated = false;
  const go = () => {
    if (navigated) return;
    navigated = true;
    // The article mounts underneath, so the veil closes fully before it can show through.
    veil.animate([{ opacity: 0.86 }, { opacity: 1 }], { duration: 180, easing: "ease-out", fill: "forwards" });
    navigate();
  };

  lift.finished.then(() => {
    // The spine moves to the middle as the cover swings, so the open spread stays centred.
    book.animate([{ transform: at(closedX, y, 1) }, { transform: at(openX, y, 1) }], { duration: 760, easing: EASE, fill: "forwards" });
    const swing = cover.animate(
      [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-172deg)" }],
      { duration: 760, easing: EASE, fill: "forwards" },
    );
    page.animate([{ filter: "brightness(.82)" }, { filter: "brightness(1)" }], { duration: 760, easing: EASE, fill: "forwards" });
    // Start loading the article while the title page is still on screen.
    window.setTimeout(go, 600);
    return swing.finished;
  }).then(() => {
    // Hold the title page a beat, then let it dissolve into the article.
    book.animate(
      [{ opacity: 1, transform: at(openX, y, 1) }, { opacity: 0, transform: at(openX, y - 10, 1.04) }],
      { duration: 380, delay: 260, easing: EASE, fill: "forwards" },
    ).finished.then(waitForArticle);
  });

  const started = performance.now();
  const from = location.pathname;
  function waitForArticle() {
    if (location.pathname === from && performance.now() - started < 5000) {
      window.setTimeout(waitForArticle, 60);
      return;
    }
    stage.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 360, delay: 80, easing: "ease-out", fill: "forwards" })
      .finished.then(() => {
        stage.remove();
        source.style.visibility = "";
      });
  }
}
