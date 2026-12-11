"use client";

import { ArrowUpRight, ArrowUp } from "lucide-react";
import Link from "next/link";
import type { FooterContent } from "@/lib/content";
import FooterLandscape from "./FooterLandscape";

export default function SiteFooter({ footer }: { footer: FooterContent }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner grid gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <p className="kicker mb-3">{footer.note}</p>
          <h2 className="footer-heading">
            <Link href="/contact" className="group no-underline">
              {footer.heading}
              <ArrowUpRight
                size={20}
                className="ml-1.5 inline-block align-[-0.08em] text-ink transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </h2>
          <a href={`mailto:${footer.email}`} className="footer-email">
            {footer.email}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-3 self-start sm:gap-x-16">
          <div className="grid content-start gap-2.5">
            <span className="kicker">Elsewhere</span>
            {footer.links.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <a key={link.label} href={link.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="footer-link">
                  {link.label}
                </a>
              );
            })}
          </div>
          <div className="grid content-start gap-2.5">
            <span className="kicker">Site</span>
            <Link href="/#selected-work" className="footer-link">Work</Link>
            <Link href="/about-us" className="footer-link">About</Link>
            <Link href="/blog" className="footer-link">Blog</Link>
            <Link href="/contact" className="footer-link">Contact</Link>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5 lg:col-span-2">
          <small className="text-[12px] text-sub">© {new Date().getFullYear()} Hisyam · Jakarta, Indonesia</small>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="footer-link inline-flex items-center gap-1.5 text-[13px]">
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
      <FooterLandscape />
    </footer>
  );
}
