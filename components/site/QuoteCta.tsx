"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { trackCtaClick } from "@/lib/analytics";
import { site } from "@/content/site";

type QuoteCtaProps = {
  className?: string;
  label?: string;
  align?: "left" | "right";
};

export function QuoteCta({
  className = "",
  label = "Get My Quote",
  align = "right",
}: QuoteCtaProps) {
  const [open, setOpen] = useState(false);
  const [hoverCapable, setHoverCapable] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setHoverCapable(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={`relative inline-flex ${className}`}
      onMouseEnter={hoverCapable ? () => setOpen(true) : undefined}
      onMouseLeave={hoverCapable ? () => setOpen(false) : undefined}
    >
      <button
        type="button"
        className="inline-flex min-h-10 items-center bg-sky px-5 py-2.5 text-[12px] font-semibold tracking-widest text-slate-deep uppercase transition-colors hover:bg-sky-bright"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <svg
          viewBox="0 0 12 12"
          aria-hidden
          className={`ml-2 h-2.5 w-2.5 shrink-0 fill-none stroke-current transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth="1.6"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>

      <div
        id={menuId}
        role="menu"
        aria-hidden={!open}
        className={`absolute top-full z-50 pt-3 transition duration-200 ${
          align === "right" ? "right-0" : "left-0"
        } ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0 pointer-events-none"
        }`}
      >
        <div className="w-70 overflow-hidden border border-white/10 bg-ink/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <div className="border-b border-white/8 px-4 py-3">
            <p className="text-[10px] font-semibold tracking-widest text-sky uppercase">
              How should we start?
            </p>
          </div>

          <a
            href={site.bookCallHref}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            className="group flex items-start gap-3 px-4 py-4 transition-colors hover:bg-white/5"
            onClick={() => {
              trackCtaClick({
                ctaId: "nav_book_call",
                ctaText: "Book a Call",
                destination: site.bookCallHref,
              });
              setOpen(false);
            }}
          >
            <span
              aria-hidden
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-sky/35"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-none stroke-sky"
                strokeWidth="1.8"
              >
                <path d="M6.5 4.5h3l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A14.5 14.5 0 0 1 4.5 6.5a2 2 0 0 1 2-2Z" />
              </svg>
            </span>
            <span>
              <span className="block text-[12px] font-semibold tracking-widest text-white uppercase transition-colors group-hover:text-sky-bright">
                Book a Call
              </span>
              <span className="mt-1 block text-xs leading-snug text-white/45">
                Pick a 30-minute time
              </span>
            </span>
          </a>

          <div className="h-px bg-white/8" />

          <Link
            href="/quote"
            role="menuitem"
            className="group flex items-start gap-3 px-4 py-4 transition-colors hover:bg-white/5"
            onClick={() => setOpen(false)}
          >
            <span
              aria-hidden
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-sky text-[11px] font-semibold tracking-widest text-slate-deep"
            >
              →
            </span>
            <span>
              <span className="block text-[12px] font-semibold tracking-widest text-white uppercase transition-colors group-hover:text-sky-bright">
                Request Quote
              </span>
              <span className="mt-1 block text-xs leading-snug text-white/45">
                Send details — 24-hour response
              </span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
