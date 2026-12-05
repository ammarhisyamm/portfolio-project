"use client";

import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import type { CaseStudy } from "@/lib/content";
import { cardCover, caseStudyCover } from "@/lib/case-study-visuals";
import { caseStudyPreview, type ReelFrame } from "@/lib/case-study-previews";
import Media from "./Media";

/** One hover frame: its own backdrop and its own arrangement of real screens. */
function Frame({ frame, kind, on }: { frame: ReelFrame; kind: "desktop" | "mobile"; on: boolean }) {
  const style = {
    background: frame.bg,
    ...(frame.focus ? { "--fx": `${frame.focus[0]}%`, "--fy": `${frame.focus[1]}%` } : {}),
  } as CSSProperties;
  return (
    <div className={`reel-frame reel-${frame.layout} reel-${kind}`} data-on={on} style={style} aria-hidden="true">
      {frame.screens.map((src, i) => {
        // In a duo the second screen is a phone, whatever the study's main device.
        const phone = kind === "mobile" || (frame.layout === "duo" && i === 1);
        return (
          <span key={src} className={`reel-shot ${phone ? "is-phone" : "is-desk"}`} style={{ "--i": i } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" decoding="async" />
          </span>
        );
      })}
    </div>
  );
}

export default function CaseStudyCover({ study, onOpen }: { study: CaseStudy; onOpen?: () => void }) {
  const preview = caseStudyPreview(study.slug);
  const [playing, setPlaying] = useState(false);
  // The reel mounts on the first hover, so its images never load for visitors who do not hover.
  const [armed, setArmed] = useState(false);
  const [frame, setFrame] = useState(0);
  const count = preview ? preview.reel.length + 1 : 1;

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setFrame((f) => (f + 1) % count), 1300);
    return () => window.clearInterval(id);
  }, [playing, count]);

  const start = () => {
    setArmed(true);
    setPlaying(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setFrame(1);
  };
  const stop = () => { setPlaying(false); setFrame(0); };
  const hover = {
    onPointerEnter: (e: PointerEvent) => { if (e.pointerType === "mouse") start(); },
    onPointerLeave: stop,
    onFocus: start,
    onBlur: stop,
  };
  const fallback = cardCover(study.slug);
  const artwork = preview ? (
    <div className={`case-cover-art case-cover-${preview.kind}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="case-cover-scene" src={preview.scene} alt="" loading="lazy" decoding="async" />
      <div className="case-cover-device">
        {preview.kind === "desktop" && (
          <div className="case-cover-browser" aria-hidden="true"><i /><i /><i /></div>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="case-cover-screen" src={preview.screen} alt={preview.alt} loading="lazy" decoding="async" />
      </div>
      {armed && preview.reel.map((f, i) => <Frame key={i} frame={f} kind={preview.kind} on={frame === i + 1} />)}
    </div>
  ) : (
    <Media src={fallback?.src || study.thumbnail || caseStudyCover(study.slug)} alt={fallback?.alt || study.thumbnail_alt || study.title} label={study.title} />
  );

  return (
    <div className="case-cover" data-playing={playing} {...(preview ? hover : {})}>
      {onOpen ? (
        <button type="button" onClick={onOpen} className="case-cover-open" aria-label={`Read ${study.title} case study`}>
          {artwork}
          <span className="case-cover-hint" aria-hidden="true">View case study</span>
        </button>
      ) : artwork}
    </div>
  );
}
