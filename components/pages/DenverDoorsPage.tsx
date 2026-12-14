import Image from "next/image";
import Link from "next/link";
import {
  denverPage,
  denverReasons,
  denverShipment,
  denverSteps,
} from "@/content/pages/denver";
import { site } from "@/content/site";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: site.url,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Fiberglass entry doors for Denver",
      item: `${site.url}/fiberglass-entry-doors-denver`,
    },
  ],
};

export function DenverDoorsPage() {
  const page = denverPage;

  return (
    <div className="bg-paper pt-16 sm:pt-18">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="relative isolate overflow-hidden bg-slate-deep text-white">
        <div className="absolute inset-0">
          <Image
            src={page.heroImage.src}
            alt={page.heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_42%] opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(22,25,31,0.92) 0%, rgba(22,25,31,0.55) 48%, rgba(22,25,31,0.28) 100%), linear-gradient(0deg, rgba(22,25,31,0.6) 0%, transparent 55%)",
            }}
            aria-hidden
          />
        </div>

        <div className="relative mx-auto flex min-h-112 max-w-295 flex-col justify-end px-5 py-16 sm:min-h-120 sm:px-8 sm:py-20 lg:min-h-140 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-[11px] tracking-widest text-sky-bright/90 uppercase">
              {page.eyebrow}
            </p>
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
                Request a Quote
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
                Ships to
              </dt>
              <dd className="mt-1 font-heading text-xl font-semibold tracking-tight">
                Denver
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-widest text-white/40 uppercase">
                Response
              </dt>
              <dd className="mt-1 font-heading text-xl font-semibold tracking-tight">
                24 hours
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-b border-line/80 bg-chalk">
        <div className="mx-auto max-w-295 px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              The opening
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
              What a Denver entry door has to survive
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              A Denver replacement has to live with high-country sun, dry air,
              and winters that swing hard. The door that arrives is specified
              for that opening.
            </p>
          </div>
          <ul className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
            {denverReasons.map((item) => (
              <li key={item.title} className="border-t border-line pt-5">
                <h3 className="font-heading text-2xl font-semibold tracking-tight text-slate-deep">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line/80 bg-chalk">
        <div className="mx-auto max-w-295 px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              The shipment
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
              One system, crated for the address
            </h2>
          </div>
          <ul className="mt-10 border-t border-line">
            {denverShipment.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  className="grid gap-2 py-5 transition-colors hover:text-sky-deep sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-heading text-xl font-semibold tracking-tight text-slate-deep sm:col-span-4">
                    {item.label}
                  </span>
                  <span className="text-sm leading-relaxed text-muted sm:col-span-8 sm:text-[15px]">
                    {item.value}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line/80 bg-chalk">
        <div className="mx-auto max-w-295 px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              The order
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
              From a Denver opening to a Pueblo crate
            </h2>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {denverSteps.map((item) => (
              <li key={item.step} className="border-t border-line pt-5">
                <p className="text-[11px] tracking-widest text-sky-deep uppercase">
                  {item.step}
                </p>
                <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-slate-deep">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted">
            Builders who need trade pricing, frame dimensions, and a dealer
            conversation should start on the{" "}
            <Link
              href="/for-contractors"
              className="font-medium text-slate-deep underline decoration-line underline-offset-4 transition-colors hover:text-sky-deep hover:decoration-sky"
            >
              contractor page
            </Link>
            . Coverage is a lifetime frame warranty for the original homeowner,
            20 years on the slab, and 10 years on the factory finish.{" "}
            <Link
              href="/warranty"
              className="font-medium text-slate-deep underline decoration-line underline-offset-4 transition-colors hover:text-sky-deep hover:decoration-sky"
            >
              Read the warranty
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-chalk">
        <div className="mx-auto grid max-w-295 gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              Denver quote
            </p>
            <h2 className="mt-3 max-w-xl font-heading text-[clamp(2rem,4.5vw,3.25rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep">
              Tell us the opening. We’ll tell you the door.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              Share the basics. We respond within 24 business hours. The door
              ships from Pueblo to the Denver address on the order.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <Link
              href="/quote"
              className="inline-flex min-h-12 items-center justify-center bg-slate-deep px-7 py-3.5 text-[13px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-ink"
            >
              Request a Quote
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
      </section>
    </div>
  );
}
