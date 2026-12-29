"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Close, Download, Menu } from "@/components/icons";
import { navItems, profile } from "@/lib/resume";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const frame = window.requestAnimationFrame(onScroll);

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-paper/90 backdrop-blur-md transition-colors duration-300 ${
        open || scrolled ? "border-ink/10" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:h-[4.5rem] sm:px-8">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3 rounded-xl"
          aria-label="Adinath Nannavare — back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-[0.65rem] bg-forest font-display text-[13px] font-semibold italic tracking-tight text-paper transition-colors duration-300 group-hover:bg-ink">
            {profile.initials}
          </span>
          <span className="hidden flex-col leading-none min-[360px]:flex">
            <span className="text-[0.92rem] font-semibold tracking-tight text-ink">
              Adinath Nannavare
            </span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-ink/60">
              Portfolio — 2026
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-ink/[0.05] hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.cvUrl}
            download
            className="hidden h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-forest sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink/35 hover:bg-ink/[0.04] lg:hidden"
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="nav-panel border-t border-ink/10 bg-paper shadow-[0_30px_50px_-30px_rgba(19,21,16,0.45)] lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-6xl flex-col px-5 pb-8 pt-3 sm:px-8"
          >
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-4 font-display text-[1.7rem] leading-none text-ink transition-colors hover:text-forest"
              >
                {item.label}
                <span className="font-mono text-[10px] tracking-[0.2em] text-forest">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={profile.cvUrl}
                download
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-forest"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/15 px-5 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-white/50"
              >
                {profile.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
