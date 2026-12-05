"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";

export type SlabCard = {
  slug: string;
  label: string;
  body: string;
  category: "Glazed" | "Solid";
  image: string;
};

const highlights = [
  {
    title: "Matched system",
    body: "Pairs with Altitude frames, TruCoat finishes, hardware, and glass as one assembly.",
  },
  {
    title: "Factory finish",
    body: "Specify any TruCoat color—or custom—for a consistent look across the opening.",
  },
  {
    title: "Built to last",
    body: "Fiberglass performance without warp, rot, or the maintenance of wood.",
  },
] as const;

export function SlabGallery({
  slabs,
  initialSlug = null,
}: {
  slabs: SlabCard[];
  initialSlug?: string | null;
}) {
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    initialSlug && slabs.some((slab) => slab.slug === initialSlug)
      ? initialSlug
      : null,
  );
  const [prevInitialSlug, setPrevInitialSlug] = useState(initialSlug);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  if (initialSlug !== prevInitialSlug) {
    setPrevInitialSlug(initialSlug);
    setActiveSlug(
      initialSlug && slabs.some((slab) => slab.slug === initialSlug)
        ? initialSlug
        : null,
    );
  }

  const active = slabs.find((slab) => slab.slug === activeSlug) ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (active) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [active]);

  return (
    <>
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {slabs.map((slab) => (
          <li key={slab.slug}>
            <button
              type="button"
              onClick={() => setActiveSlug(slab.slug)}
              className="group flex h-full w-full flex-col bg-chalk text-left transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
            >
              <div className="relative aspect-3/4 overflow-hidden bg-mist">
                <Image
                  src={slab.image}
                  alt={`${slab.label} fiberglass door slab`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:p-6"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/45 group-focus-visible:bg-ink/45 max-md:bg-ink/30"
                  aria-hidden
                >
                  <span className="inline-flex min-h-10 translate-y-1 items-center border border-white/80 bg-white/95 px-4 py-2 text-[11px] font-semibold tracking-widest text-slate-deep uppercase opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-md:translate-y-0 max-md:opacity-100">
                    Learn more
                  </span>
                </div>
              </div>
              <div className="px-4 py-4 sm:px-5">
                <span className="font-heading text-lg font-semibold tracking-tight text-slate-deep sm:text-xl">
                  {slab.label}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                  {slab.body}
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(100%-1.25rem,56rem)] max-h-[min(92dvh,40rem)] overflow-hidden border-0 bg-transparent p-0 shadow-none backdrop:bg-ink/75 open:flex"
        onClose={() => setActiveSlug(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setActiveSlug(null);
          }
        }}
      >
        {active ? (
          <div className="flex max-h-[min(92dvh,40rem)] w-full flex-col overflow-hidden bg-chalk sm:flex-row">
            <div className="relative aspect-3/4 shrink-0 bg-mist sm:aspect-auto sm:w-[42%] sm:min-h-120">
              <Image
                src={active.image}
                alt={`${active.label} fiberglass door slab`}
                fill
                sizes="(max-width: 640px) 100vw, 40vw"
                className="object-contain p-8"
              />
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-6 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-widest text-muted uppercase">
                    {active.category} slab
                  </p>
                  <h3
                    id={titleId}
                    className="mt-2 font-heading text-[clamp(2rem,4vw,2.75rem)] leading-[0.95] font-semibold tracking-tight text-slate-deep"
                  >
                    {active.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSlug(null)}
                  className="shrink-0 text-[11px] font-medium tracking-widest text-muted uppercase transition-colors hover:text-slate-deep"
                  aria-label="Close"
                >
                  Close
                </button>
              </div>

              <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
                {active.body} Part of the Altitude complete fiberglass door
                system—finished with TruCoat and shipped from Pueblo, Colorado.
              </p>

              <ul className="mt-8 border-t border-line">
                {highlights.map((item) => (
                  <li key={item.title} className="border-b border-line py-4">
                    <p className="font-heading text-lg font-semibold tracking-tight text-slate-deep">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href="/quote"
                  className="inline-flex min-h-11 items-center bg-slate-deep px-6 py-3 text-[12px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-ink"
                  onClick={() => setActiveSlug(null)}
                >
                  Request Quote
                </Link>
                <a
                  href={site.bookCallHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-medium tracking-wide text-slate-deep transition-colors hover:text-sky-deep"
                >
                  Book a Call
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
