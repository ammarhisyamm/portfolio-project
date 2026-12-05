"use client";

import { useEffect, useState, type PointerEvent } from "react";
import type { CaseStudy } from "@/lib/content";
import { cardCover, caseStudyCover } from "@/lib/case-study-visuals";
import { caseStudyPreview } from "@/lib/case-study-previews";
import Media from "./Media";

export default function CaseStudyCover({ study, onOpen }: { study: CaseStudy; onOpen?: () => void }) {
  const preview = caseStudyPreview(study.slug);
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);
  const count = preview ? preview.extras.length + 1 : 1;

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setFrame((f) => (f + 1) % count), 900);
    return () => window.clearInterval(id);
  }, [playing, count]);

  const hover = {
    onPointerEnter: (e: PointerEvent) => { if (e.pointerType === "mouse") setPlaying(true); },
    onPointerLeave: () => { setPlaying(false); setFrame(0); },
    onFocus: () => setPlaying(true),
    onBlur: () => { setPlaying(false); setFrame(0); },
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
        <div className="case-cover-reel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="case-cover-screen" src={preview.screen} alt={preview.alt} loading="lazy" decoding="async" />
          {/* On hover the other screens play over it one after another, like a GIF. */}
          {preview.extras.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} className="case-cover-screen case-cover-frame" data-on={frame === i + 1} src={src} alt="" loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
      <div className="case-cover-progress" aria-hidden="true">
        {[preview.screen, ...preview.extras].map((src, i) => (
          <i key={src} data-on={playing && i <= frame} />
        ))}
      </div>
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
