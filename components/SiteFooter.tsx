"use client";

import { ArrowUpRight, ArrowUp } from "lucide-react";
import Link from "next/link";
import type { FooterContent } from "@/lib/content";
import FooterLandscape from "./FooterLandscape";

export default function SiteFooter({ footer }: { footer: FooterContent }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner grid gap-8 lg:grid-cols-[1.4fr_auto] lg:gap-14">
      <div>
        <p className="kicker mb-3">
          {footer.note}
        </p>
        <h2 className="t-display">
          <Link
            href="/contact"
            className="group no-underline"
          >
            {footer.heading}
            <ArrowUpRight
              size={24}
              className="ml-2 inline-block align-[0.05em] text-muted transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
              aria-hidden="true"
            />
          </Link>
        </h2>
      </div>
      <div className="flex flex-col items-start lg:justify-self-end">
        <a href={`mailto:${footer.email}`} className="py-1.5 text-[13px] text-sub no-underline hover:text-ink">
          {footer.email}
        </a>
        {footer.links.map((link) => {
          const external = link.href.startsWith("http");
          return (
            <a
              key={link.label}
              href={link.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className="py-1.5 text-[13px] text-sub no-underline hover:text-ink"
            >
              {link.label}
            </a>
          );
        })}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="mt-4 text-xs text-muted underline underline-offset-4 hover:text-ink"
        >
          Back to top <ArrowUp size={11} className="inline" aria-hidden="true" />
        </button>
      </div>
      <small className="border-t border-black/10 pt-4 text-[10px] uppercase tracking-[0.04em] text-muted lg:col-span-2">
        © {new Date().getFullYear()} Hisyam. Jakarta, Indonesia.
      </small>
      </div>
      <FooterLandscape />
    </footer>
  );
}
