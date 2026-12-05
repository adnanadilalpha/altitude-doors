import Link from "next/link";
import { site } from "@/content/site";

export function ProductClose() {
  return (
    <section className="border-t border-line bg-chalk">
      <div className="mx-auto grid max-w-295 gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="text-[11px] tracking-widest text-muted uppercase">
            Spec with us
          </p>
          <h2 className="mt-3 max-w-xl font-heading text-[clamp(2rem,4.5vw,3.25rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep">
            Ready to put this into an opening?
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Share the basics. We respond within 24 business hours with next
            steps for your quote.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
          <Link
            href="/quote"
            className="inline-flex min-h-12 items-center justify-center bg-slate-deep px-7 py-3.5 text-[13px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-ink"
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
    </section>
  );
}
