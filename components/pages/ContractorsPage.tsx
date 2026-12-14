import Image from "next/image";
import Link from "next/link";
import {
  contractorBenefits,
  contractorSpecs,
  contractorSteps,
  forContractorsPage,
} from "@/content/pages/for-contractors";
import { site } from "@/content/site";

export function ContractorsPage() {
  const page = forContractorsPage;

  return (
    <div className="bg-paper pt-16 sm:pt-18">
      <section className="relative isolate overflow-hidden bg-slate-deep text-white">
        <div className="absolute inset-0">
          <Image
            src={page.heroImage.src}
            alt={page.heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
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
                Request Trade Quote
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
                Response
              </dt>
              <dd className="mt-1 font-heading text-xl font-semibold tracking-tight">
                24 hours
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
                Ship from
              </dt>
              <dd className="mt-1 font-heading text-xl font-semibold tracking-tight">
                Pueblo, CO
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-b border-line/80 bg-chalk">
        <div className="mx-auto grid max-w-295 items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              Why crews choose Altitude
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
              Built for the way you work
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              A coordinated system with fiberglass frames and slabs, matched
              trim, hardware, and glazing—so installs stay predictable and
              callbacks stay rare.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="border-t border-line">
              {contractorBenefits.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="font-heading text-xl font-semibold tracking-tight text-slate-deep sm:col-span-4">
                    {item.title}
                  </p>
                  <p className="text-sm leading-relaxed text-muted sm:col-span-8 sm:text-[15px]">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-line/80 bg-chalk">
        <div className="mx-auto max-w-295 px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              Specs
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
              Standard frame dimensions and coverage
            </h2>
          </div>
          <ul className="mt-10 border-t border-line">
            {contractorSpecs.map((item) => (
              <li key={item.label} className="border-b border-line">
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
        <div className="mx-auto grid max-w-295 items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:order-2 lg:col-span-5">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              One assembly
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
              Spec the system, not a pile of parts
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Frame depths match standard openings. Finishes, hardware, and
              glass land as one TruCoat-matched unit—ready for the crew.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4">
              <Link
                href="/products"
                className="group inline-flex items-center text-[13px] font-medium tracking-wide text-slate-deep transition-colors hover:text-sky-deep"
              >
                See the system
                <span
                  aria-hidden
                  className="ml-2 transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
              <Link
                href="/fiberglass-entry-doors-denver"
                className="group inline-flex items-center text-[13px] font-medium tracking-wide text-slate-deep transition-colors hover:text-sky-deep"
              >
                Shipping to Denver
                <span
                  aria-hidden
                  className="ml-2 transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
          <div className="lg:order-1 lg:col-span-7">
            <div className="relative aspect-4/3 overflow-hidden bg-mist">
              <Image
                src={page.systemImage.src}
                alt={page.systemImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain p-6 sm:p-10"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line/80 bg-chalk">
        <div className="mx-auto max-w-295 px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              The process
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
              From quote to install
            </h2>
          </div>

          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {contractorSteps.map((item) => (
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
        </div>
      </section>

      <section className="border-b border-line/80 bg-chalk">
        <div className="mx-auto grid max-w-295 items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              Trade partners
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep text-balance">
              Become an Altitude dealer
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              We partner with door fabricators, installers, and building supply
              companies. Dealers get trade pricing, marketing support, and a
              line clients ask for by name.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center bg-slate-deep px-6 py-3 text-[12px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-ink"
              >
                Contact us
              </Link>
              <a
                href={site.emailHref}
                className="text-[13px] font-medium tracking-wide text-slate-deep transition-colors hover:text-sky-deep"
              >
                {site.email}
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-4/3 overflow-hidden bg-mist">
              <Image
                src={page.installImage.src}
                alt={page.installImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-chalk">
        <div className="mx-auto grid max-w-295 gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              Next opening
            </p>
            <h2 className="mt-3 max-w-xl font-heading text-[clamp(2rem,4.5vw,3.25rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep">
              Ready to put Altitude on the schedule?
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              Send project basics. We respond within 24 business hours with next
              steps for your trade quote.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <Link
              href="/quote"
              className="inline-flex min-h-12 items-center justify-center bg-slate-deep px-7 py-3.5 text-[13px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-ink"
            >
              Request Trade Quote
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
