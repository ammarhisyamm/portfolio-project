import type { CaseStudy } from "@/lib/content";
import { cardCover, caseStudyCover } from "@/lib/case-study-visuals";
import { caseStudyPreview } from "@/lib/case-study-previews";
import Media from "./Media";

export default function CaseStudyCover({ study, onOpen }: { study: CaseStudy; onOpen?: () => void }) {
  const preview = caseStudyPreview(study.slug);
  const fallback = cardCover(study.slug);
  const artwork = preview ? (
    <div className={`case-cover-art shot-${preview.layout}`} style={{ background: preview.bg }}>
      {preview.photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="shot-photo" src={preview.photo} alt="" loading="lazy" decoding="async" />
      )}
      {preview.layout === "web" ? (
        <>
          <div className="shot-browser">
            <div className="shot-browser-bar" aria-hidden="true"><i /><i /><i /><span /></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview.screens[0]} alt={preview.alt} loading="lazy" decoding="async" />
          </div>
          {preview.screens[1] && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="shot-phone" src={preview.screens[1]} alt="" loading="lazy" decoding="async" />
          )}
        </>
      ) : (
        <div className="shot-row">
          {preview.screens.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} className="shot-screen" src={src} alt={i === 1 ? preview.alt : ""} loading="lazy" decoding="async" />
          ))}
        </div>
      )}
    </div>
  ) : (
    <Media src={fallback?.src || study.thumbnail || caseStudyCover(study.slug)} alt={fallback?.alt || study.thumbnail_alt || study.title} label={study.title} />
  );

  return (
    <div className="case-cover">
      {onOpen ? (
        <button type="button" onClick={onOpen} className="case-cover-open" aria-label={`Read ${study.title} case study`}>
          {artwork}
          <span className="case-cover-hint" aria-hidden="true">View case study</span>
        </button>
      ) : artwork}
    </div>
  );
}
