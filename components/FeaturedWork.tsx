"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { reducedMotion } from "@/lib/utils";
import type { CaseStudy } from "@/lib/content";
import CaseStudyCover from "./CaseStudyCover";

/** Studies shown before "View all work"; the rest stay one click away. */
const INITIAL_COUNT = 3;

export default function FeaturedWork({
  caseStudies,
  onOpen,
}: {
  caseStudies: CaseStudy[];
  onOpen: (cs: CaseStudy) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? caseStudies : caseStudies.slice(0, INITIAL_COUNT);

  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-stagger]",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: "top 88%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [caseStudies.length]);

  if (caseStudies.length === 0) return null;

  return (
    <div ref={ref}>
      <div className="grid gap-12 sm:gap-14">
        {visible.map((p) => {
          const meta = [p.client, p.role, p.year].filter(Boolean);
          return (
            <article key={p.slug} data-stagger className="work-card group">
              <CaseStudyCover study={p} onOpen={() => onOpen(p)} plain />
              <div className="mt-5 grid gap-2.5 sm:mt-6">
                <h3 className="text-[17px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[18px]">
                  <button type="button" onClick={() => onOpen(p)} className="text-left focus-visible:outline-2 focus-visible:outline-offset-4">{p.title}</button>
                </h3>
                {p.short_description && <p className="max-w-[600px] text-pretty text-[15px] leading-[1.6] text-sub">{p.short_description}</p>}
                {meta.length > 0 && (
                  <p className="flex flex-wrap items-center gap-x-2 text-[14px] text-muted">
                    {meta.map((item, i) => (
                      <span key={item} className="contents">
                        {i > 0 && <span aria-hidden="true">·</span>}
                        <span>{item}</span>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {caseStudies.length > INITIAL_COUNT && (
        <div className="mt-10 sm:mt-12">
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            aria-expanded={showAll}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-panel px-5 text-[13px] font-medium text-ink transition-colors hover:bg-bg"
          >
            {showAll ? "Show featured work" : `View ${caseStudies.length - INITIAL_COUNT} more ${caseStudies.length - INITIAL_COUNT === 1 ? "case study" : "case studies"}`}
            <ChevronDown size={15} aria-hidden="true" className={`transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </div>
  );
}
