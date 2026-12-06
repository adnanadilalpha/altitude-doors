"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { QuoteCta } from "@/components/site/QuoteCta";
import { nav, site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavId = useId();

  function closeMenu() {
    setOpen(false);
    setProductsOpen(false);
  }

  function toggleMenu() {
    setOpen((value) => {
      const next = !value;
      if (!next) setProductsOpen(false);
      return next;
    });
  }

  useEffect(() => {
    document.documentElement.toggleAttribute("data-nav-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.removeAttribute("data-nav-open");
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/10 bg-slate-deep/95 backdrop-blur-md">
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
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {nav.map((item) => {
              const active =
                pathname === item.href ||
                ("children" in item &&
                  item.children?.some(
                    (child) =>
                      pathname === child.href ||
                      pathname.startsWith(`${child.href}/`),
                  ));

              if ("children" in item && item.children) {
                return (
                  <div key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold tracking-wide text-white/90 transition-colors group-hover:text-white"
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      {item.label}
                      <svg
                        viewBox="0 0 12 12"
                        aria-hidden
                        className="h-2.5 w-2.5 fill-none stroke-current transition-transform duration-200 group-hover:rotate-180"
                        strokeWidth="1.6"
                      >
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    </Link>

                    <div className="invisible absolute left-1/2 top-full z-30 w-180 -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="overflow-hidden border border-white/10 bg-ink/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md">
                        <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
                          <p className="text-[10px] font-semibold tracking-widest text-sky uppercase">
                            Door system
                          </p>
                          <Link
                            href={item.href}
                            className="text-[11px] font-semibold tracking-widest text-white/45 uppercase transition-colors hover:text-sky"
                          >
                            View all
                          </Link>
                        </div>

                        <div className="grid grid-cols-[1fr_11rem]">
                          <div className="grid grid-cols-2 gap-px bg-white/6 p-px">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="group/item flex flex-col gap-1 bg-ink px-5 py-4 transition-colors hover:bg-white/5"
                                aria-current={
                                  pathname === child.href ? "page" : undefined
                                }
                              >
                                <span className="text-sm font-semibold tracking-wide text-white transition-colors group-hover/item:text-sky-bright">
                                  {child.label}
                                </span>
                                {"description" in child && child.description ? (
                                  <span className="text-xs leading-snug text-white/40">
                                    {child.description}
                                  </span>
                                ) : null}
                              </Link>
                            ))}
                          </div>

                          <Link
                            href="/products"
                            className="group/photo relative min-h-full overflow-hidden bg-ink"
                            aria-label="View all products"
                          >
                            <Image
                              src="/products/heroes/nav-entry.jpg"
                              alt="Black Altitude fiberglass entry door with sidelite"
                              fill
                              sizes="176px"
                              className="object-cover transition-transform duration-500 group-hover/photo:scale-105"
                            />
                            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent px-3 pb-3 pt-10 text-[10px] font-semibold tracking-widest text-white uppercase">
                              Overview
                            </span>
                          </Link>
                        </div>

                        <div className="border-t border-white/8 px-5 py-3.5">
                          <Link
                            href="/quote"
                            className="inline-flex items-center text-[11px] font-semibold tracking-widest text-sky uppercase transition-colors hover:text-sky-bright"
                          >
                            Spec your system
                            <span aria-hidden className="ml-2">
                              →
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm font-semibold tracking-wide text-white/90 transition-colors hover:text-white"
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <TrackedAnchor
              href={site.phoneHref}
              ctaId="header_phone"
              ctaText={site.phone}
              className="hidden text-[13px] font-semibold tracking-wide text-white/90 transition-colors hover:text-sky xl:inline"
            >
              {site.phone}
            </TrackedAnchor>
            <QuoteCta className="hidden md:inline-flex" />
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center text-white lg:hidden"
              aria-expanded={open}
              aria-controls={mobileNavId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={toggleMenu}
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
      </div>

      {open ? (
        <div
          id={mobileNavId}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 top-16 z-40 overflow-y-auto bg-slate-deep pb-8 sm:top-18 lg:hidden"
        >
          <nav className="flex flex-col gap-1 px-5 py-8" aria-label="Mobile">
            {nav.map((item) => {
              const hasChildren =
                "children" in item && Boolean(item.children?.length);

              if (hasChildren) {
                return (
                  <div
                    key={item.href}
                    className="border-b border-white/10 py-4"
                  >
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 text-left"
                      aria-expanded={productsOpen}
                      onClick={() => setProductsOpen((value) => !value)}
                    >
                      <span className="font-heading text-3xl font-semibold tracking-tight text-white">
                        {item.label}
                      </span>
                      <svg
                        viewBox="0 0 12 12"
                        aria-hidden
                        className={`h-3 w-3 shrink-0 fill-none stroke-white/70 transition-transform duration-200 ${
                          productsOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth="1.6"
                      >
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    </button>

                    {productsOpen ? (
                      <div className="mt-4 grid gap-1">
                        <Link
                          href={item.href}
                          className="py-2.5 text-sm font-semibold tracking-wide text-sky"
                          onClick={closeMenu}
                          aria-current={
                            pathname === item.href ? "page" : undefined
                          }
                        >
                          View all products
                        </Link>
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex flex-col gap-0.5 py-2.5"
                            onClick={closeMenu}
                            aria-current={
                              pathname === child.href ? "page" : undefined
                            }
                          >
                            <span className="text-sm font-semibold text-white/85">
                              {child.label}
                            </span>
                            {"description" in child && child.description ? (
                              <span className="text-xs text-white/40">
                                {child.description}
                              </span>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <div key={item.href} className="border-b border-white/10 py-4">
                  <Link
                    href={item.href}
                    className="font-heading text-3xl font-semibold tracking-tight text-white"
                    onClick={closeMenu}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
