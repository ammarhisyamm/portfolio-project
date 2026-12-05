"use client";

import { useRef, type PointerEvent } from "react";

/**
 * The engraved landscape that closes the site. It rests softly washed out; the pointer works
 * like a magnifying glass that brings the ink up to full strength under it, while the whole
 * scene drifts a few pixels the other way for depth. Still on touch and reduced motion.
 */
export default function FooterLandscape() {
  const ref = useRef<HTMLDivElement>(null);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width;
    const y = (event.clientY - r.top) / r.height;
    ref.current.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
    ref.current.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
    ref.current.style.setProperty("--px", (x - 0.5).toFixed(3));
    ref.current.style.setProperty("--py", (y - 0.5).toFixed(3));
    ref.current.dataset.lens = "on";
  };
  const leave = () => {
    if (!ref.current) return;
    ref.current.dataset.lens = "off";
    ref.current.style.setProperty("--px", "0");
    ref.current.style.setProperty("--py", "0");
  };

  return (
    <div ref={ref} className="footer-landscape" data-lens="off" onPointerMove={move} onPointerLeave={leave} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="footer-landscape-base" src="/footer/landscape.webp" alt="" loading="lazy" decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="footer-landscape-lens" src="/footer/landscape.webp" alt="" loading="lazy" decoding="async" />
    </div>
  );
}
