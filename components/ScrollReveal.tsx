"use client";

import { useEffect } from "react";

// Sections ease up into place as they scroll into view, on every page and inside the
// case study overlay. Anything already on screen when it appears is left alone, so
// nothing visible ever blinks out; reduced motion turns the whole thing off.
const CANDIDATES = "main section, main .panel, main .case-cover, [data-lenis-prevent] section, .site-footer-inner";
const SKIP = ".museum-world, .museum-gallery, .home-entrance, .design-lab-panel, header, nav, [data-no-reveal]";

export default function ScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.reveal = "in";
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    let frame = 0;
    const scan = () => {
      frame = 0;
      const limit = window.innerHeight * 1.6;
      document.querySelectorAll<HTMLElement>(CANDIDATES).forEach((el) => {
        if (el.dataset.reveal || el.closest(SKIP)) return;
        if (el.parentElement?.closest("[data-reveal]")) return;
        const rect = el.getBoundingClientRect();
        if (rect.height === 0 || rect.height > limit) return;
        if (rect.top < window.innerHeight * 0.92) {
          el.dataset.reveal = "seen";
          return;
        }
        el.dataset.reveal = "wait";
        io.observe(el);
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(scan); };

    schedule();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { mo.disconnect(); io.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, []);

  return null;
}
