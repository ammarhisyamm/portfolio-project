"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { CaseStudy, HomeCategory } from "@/lib/content";
import SelectedWork from "./SelectedWork";
import CategoryStacks from "./CategoryStacks";

const TABS = [
  { key: "projects", label: "Projects" },
  { key: "exploration", label: "Design exploration" },
] as const;
type Tab = (typeof TABS)[number]["key"];

/** Case studies and design exploration share one panel; a pill switch moves between them. */
export default function HomeWork({ caseStudies, categories }: { caseStudies: CaseStudy[]; categories: HomeCategory[] }) {
  const [tab, setTab] = useState<Tab>("projects");
  const tabs = categories.length ? TABS : TABS.slice(0, 1);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const reduce = useReducedMotion();

  const onKey = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length].key;
    setTab(next);
    refs.current[next]?.focus();
  };

  return (
    <section id="selected-work" className="panel scroll-mt-28 p-5 sm:p-8" aria-label="Work">
      <div role="tablist" aria-label="Work" className="work-tabs">
        {tabs.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => { refs.current[t.key] = el; }}
            type="button"
            role="tab"
            id={`work-tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`work-panel-${t.key}`}
            tabIndex={tab === t.key ? 0 : -1}
            onClick={() => setTab(t.key)}
            onKeyDown={(event) => onKey(event, i)}
            className="work-tab"
          >
            {tab === t.key && (
              <motion.span
                layoutId="work-tab-pill"
                className="work-tab-pill"
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36, mass: 0.8 }}
                aria-hidden="true"
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`work-panel-${t.key}`}
          aria-labelledby={`work-tab-${t.key}`}
          hidden={tab !== t.key}
          className="work-panel mt-6 sm:mt-7"
        >
          {t.key === "projects" ? <SelectedWork caseStudies={caseStudies} /> : <CategoryStacks categories={categories} bare />}
        </div>
      ))}
    </section>
  );
}
