import Image from "next/image";
import Link from "next/link";
import { ProductClose } from "@/components/products/ProductClose";
import { ProductSystemNav } from "@/components/products/ProductSystemNav";
import { SlabGallery } from "@/components/products/SlabGallery";
import {
  glazedSlabs,
  solidSlabs,
  toSlabCards,
} from "@/content/pages/slabs";
import type { PageContent } from "@/content/pages/types";
import { productHeroImages } from "@/content/pages/product-nav";
import { site } from "@/content/site";

function breadcrumbJsonLd(page: PageContent) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    ...(page.slug === "products"
      ? []
      : [{ name: page.title.replace(/\.$/, ""), path: `/${page.slug}` }]),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };
}

export function ProductPage({
  page,
  initialSlabSlug = null,
}: {
  page: PageContent;
  initialSlabSlug?: string | null;
}) {
  const hero = productHeroImages[page.slug] ?? productHeroImages.products;
  const diagramHero =
    page.slug === "frame-system" ||
    page.slug === "hardware" ||
    page.slug === "finishes";

  return (
    <div className="bg-paper pt-16 sm:pt-18">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(page)),
        }}
      />
      <ProductSystemNav current={`/${page.slug}`} />

      <section className="relative isolate overflow-hidden bg-slate-deep text-white">
        <div className="absolute inset-0">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className={
              diagramHero
                ? "object-contain object-[85%_center] opacity-35 sm:object-right"
                : "object-cover object-center opacity-60"
            }
          />
          <div
            className="absolute inset-0"
            style={{
              background: diagramHero
                ? "linear-gradient(105deg, rgba(22,25,31,0.97) 0%, rgba(22,25,31,0.88) 42%, rgba(22,25,31,0.55) 100%)"
                : "linear-gradient(90deg, rgba(22,25,31,0.88) 0%, rgba(22,25,31,0.45) 48%, rgba(22,25,31,0.2) 100%), linear-gradient(0deg, rgba(22,25,31,0.55) 0%, transparent 55%)",
            }}
            aria-hidden
          />
        </div>

        <div className="relative mx-auto flex min-h-112 max-w-295 flex-col justify-end px-5 py-16 sm:min-h-120 sm:px-8 sm:py-20 lg:min-h-140 lg:py-24">
          <div className="max-w-3xl">
            {page.eyebrow ? (
              <p className="text-[11px] tracking-widest text-sky-bright/90 uppercase">
                {page.eyebrow}
              </p>
            ) : null}
            <h1 className="mt-4 font-heading text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9] font-semibold tracking-tight text-balance">
              {page.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {page.intro}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                href="/quote"
                className="inline-flex min-h-12 items-center bg-sky px-7 py-3.5 text-[13px] font-semibold tracking-widest text-slate-deep uppercase transition-colors hover:bg-sky-bright"
              >
                Request Quote
              </Link>
              <a
                href={site.bookCallHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center text-[13px] font-medium tracking-wide text-white/80 transition-colors hover:text-white"
              >
                Book a call
                <span
                  aria-hidden
                  className="ml-2 transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            </div>
          </div>

          <dl className="mt-14 grid max-w-3xl grid-cols-1 gap-5 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-8">
            <div>
              <dt className="text-[11px] tracking-widest text-white/40 uppercase">
                Built in
              </dt>
              <dd className="mt-1 font-heading text-xl font-semibold tracking-tight">
                Pueblo, CO
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-widest text-white/40 uppercase">
                Frame warranty
              </dt>
              <dd className="mt-1 font-heading text-xl font-semibold tracking-tight">
                Lifetime
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-widest text-white/40 uppercase">
                Ship
              </dt>
              <dd className="mt-1 font-heading text-xl font-semibold tracking-tight">
                Nationwide
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="bg-chalk">
        {page.sections.map((section, sectionIndex) => {
          const hasLinks = Boolean(section.links?.length);
          const linksHaveImages = section.links?.some((link) => link.image);
          const isFinishOrGlass =
            page.slug === "finishes" || page.slug === "glass";
          const flip = Boolean(section.image) && sectionIndex % 2 === 1;
          const isLast = sectionIndex === page.sections.length - 1;

          return (
            <section
              key={section.id ?? section.title ?? `section-${sectionIndex}`}
              id={section.id}
              className={`scroll-mt-24 ${
                isLast ? "" : "border-b border-line/80"
              }`}
            >
              <div className="mx-auto max-w-295 px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
                {section.image ? (
                  <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    <div
                      className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}
                    >
                      <SectionCopy section={section} />
                      <SectionBlocks blocks={section.blocks} />
                    </div>
                    <div
                      className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}
                    >
                      <div className="relative aspect-4/3 overflow-hidden bg-mist">
                        <Image
                          src={section.image.src}
                          alt={section.image.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-contain p-6 sm:p-10"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div
                      className={
                        section.body || section.blocks?.length
                          ? "grid gap-8 lg:grid-cols-12 lg:gap-12"
                          : ""
                      }
                    >
                      {section.title ? (
                        <div
                          className={
                            section.body || section.blocks?.length
                              ? "lg:col-span-4"
                              : "max-w-2xl"
                          }
                        >
                          <h2 className="font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
                            {section.title}
                          </h2>
                        </div>
                      ) : null}

                      {section.body || section.blocks?.length ? (
                        <div className="lg:col-span-8">
                          {section.body ? (
                            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                              {section.body}
                            </p>
                          ) : null}
                          <SectionBlocks blocks={section.blocks} />
                        </div>
                      ) : null}
                    </div>

                    {page.slug === "slabs" ? (
                      <SlabGallery
                        slabs={toSlabCards(
                          section.id === "solid" ? solidSlabs : glazedSlabs,
                          section.id === "solid" ? "Solid" : "Glazed",
                        )}
                        initialSlug={initialSlabSlug}
                      />
                    ) : null}

                    {hasLinks && page.slug !== "slabs" ? (
                      <ul
                        className={`mt-10 grid gap-3 sm:gap-4 ${
                          isFinishOrGlass
                            ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                            : linksHaveImages
                              ? "sm:grid-cols-2 lg:grid-cols-3"
                              : "sm:grid-cols-2"
                        }`}
                      >
                        {section.links?.map((link) => (
                          <li key={`${link.href}-${link.label}`}>
                            <Link
                              href={link.href}
                              className="group flex h-full flex-col bg-chalk transition-colors hover:bg-paper"
                            >
                              {link.image ? (
                                <div
                                  className={`relative overflow-hidden bg-mist ${
                                    isFinishOrGlass
                                      ? "aspect-square"
                                      : "aspect-4/3"
                                  }`}
                                >
                                  <Image
                                    src={link.image}
                                    alt={link.label}
                                    fill
                                    sizes="(max-width: 768px) 50vw, 25vw"
                                    className={`transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                                      page.slug === "finishes"
                                        ? "object-cover"
                                        : "object-contain p-5"
                                    }`}
                                  />
                                </div>
                              ) : null}
                              <div className="flex flex-1 flex-col px-5 py-5">
                                <span className="font-heading text-xl font-semibold tracking-tight text-slate-deep">
                                  {link.label}
                                </span>
                                {link.body ? (
                                  <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                                    {link.body}
                                  </span>
                                ) : null}
                                <span
                                  aria-hidden
                                  className="mt-5 text-[12px] font-medium tracking-wide text-slate-deep/50 transition-colors group-hover:text-sky-deep"
                                >
                                  View
                                  <span className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
                                    →
                                  </span>
                                </span>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {page.related?.length ? (
        <nav aria-label="Related pages" className="border-t border-line bg-paper">
          <div className="mx-auto flex max-w-295 flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
            <p className="shrink-0 text-[11px] tracking-widest text-muted uppercase">
              Also see
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {page.related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-slate-deep underline decoration-line underline-offset-4 transition-colors hover:text-sky-deep hover:decoration-sky"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      ) : null}

      <ProductClose />
    </div>
  );
}

function SectionCopy({
  section,
}: {
  section: PageContent["sections"][number];
}) {
  return (
    <>
      {section.title ? (
        <h2 className="font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
          {section.title}
        </h2>
      ) : null}
      {section.body ? (
        <p
          className={`max-w-md text-base leading-relaxed text-muted sm:text-lg ${
            section.title ? "mt-5" : ""
          }`}
        >
          {section.body}
        </p>
      ) : null}
    </>
  );
}

function SectionBlocks({
  blocks,
}: {
  blocks?: PageContent["sections"][number]["blocks"];
}) {
  if (!blocks?.length) return null;

  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p
              key={`p-${index}`}
              className="mt-4 max-w-2xl text-base leading-relaxed text-muted"
            >
              {block.text}
            </p>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={`l-${index}`} className="mt-8 space-y-0 border-t border-line">
              {block.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-line py-3.5 text-sm leading-relaxed text-slate-deep sm:text-[15px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "table") {
          return (
            <div key={`t-${index}`} className="mt-8 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-deep">
                    {block.headers.map((header) => (
                      <th
                        key={header}
                        className="px-0 py-3 pr-6 text-[11px] font-semibold tracking-widest text-slate-deep uppercase"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row.join("-")} className="border-b border-line">
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`${cell}-${cellIndex}`}
                          className={`px-0 py-3.5 pr-6 ${
                            cellIndex === 0
                              ? "w-[38%] font-medium text-slate-deep"
                              : "text-muted"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return (
          <Link
            key={`c-${index}`}
            href={block.href}
            className="mt-8 inline-flex min-h-11 items-center bg-slate-deep px-6 py-3 text-[12px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-ink"
          >
            {block.label}
          </Link>
        );
      })}
    </>
  );
}
