"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-deep/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-295 items-center justify-between gap-6 px-5 sm:h-18 sm:px-8">
        <Link
          href="/"
          className="relative z-10 shrink-0"
          aria-label="Altitude Doors home"
        >
          <Image
            src="/brand/logo-header.png"
            alt="Altitude Fiberglass Doors"
            width={200}
            height={75}
            className="h-9 w-auto sm:h-10"
            priority
          />
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary"
        >
          {nav.map((item) =>
            "children" in item && item.children ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="text-sm font-semibold tracking-wide text-white transition-colors hover:text-sky-bright"
                >
                  {item.label}
                </Link>
                <div className="invisible absolute left-1/2 top-full z-20 min-w-44 -translate-x-1/2 pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <div className="border border-line bg-chalk py-2 shadow-sm">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-ink/75 transition-colors hover:bg-mist hover:text-ink"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold tracking-wide text-white transition-colors hover:text-sky-bright"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={site.phoneHref}
            className="hidden text-[13px] font-semibold tracking-wide text-white/90 transition-colors hover:text-sky xl:inline"
          >
            {site.phone}
          </a>
          <Link
            href="/#quote"
            className="hidden min-h-10 items-center bg-sky px-5 py-2.5 text-[12px] font-semibold tracking-widest text-slate-deep uppercase transition-colors hover:bg-sky-bright md:inline-flex"
          >
            Get My Quote
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 top-16 z-40 overflow-y-auto bg-slate-deep lg:hidden"
        >
          <nav className="flex flex-col gap-1 px-5 py-8" aria-label="Mobile">
            {nav.map((item) => (
              <div key={item.href} className="border-b border-white/10 py-4">
                <Link
                  href={item.href}
                  className="font-heading text-3xl font-semibold tracking-tight text-white"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {"children" in item && item.children ? (
                  <div className="mt-3 flex flex-col gap-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="text-sm text-white/60"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <Link
              href="/#quote"
              className="mt-8 inline-flex items-center justify-center bg-sky px-5 py-4 text-base font-semibold tracking-widest text-slate-deep uppercase"
              onClick={() => setOpen(false)}
            >
              Get My Quote
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
