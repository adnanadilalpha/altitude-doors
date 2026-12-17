import type { Metadata } from "next";
import Link from "next/link";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Request a Quote",
  description:
    "Tell us about your project and we’ll respond within 24 business hours to discuss your quote. Residential and contractor inquiries welcome.",
  path: "/quote",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/quote" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function QuotePage() {
  return (
    <div className="bg-paper pt-16 sm:pt-18">
      <section className="bg-slate text-white">
        <div className="mx-auto max-w-295 px-5 py-14 sm:px-8 sm:py-16">
          <p className="text-[11px] font-semibold tracking-widest text-sky uppercase">
            24-hour response
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Request a Quote
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/75 sm:text-lg">
            Tell us about your project and we will put together a detailed
            quote. Prefer to talk?{" "}
            <a
              href={site.bookCallHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky hover:underline"
            >
              Book a Call
            </a>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-295 gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_0.85fr] lg:py-16">
        <QuoteForm />
        <aside className="h-fit border border-slate/10 bg-white p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-semibold text-slate-deep">
            What to expect
          </h2>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-muted">
            <li>Response within 24 business hours to discuss your quote</li>
            <li>Lifetime warranty on frames</li>
            <li>Nationwide shipping from Pueblo, Colorado</li>
            <li>Homeowner and contractor projects welcome</li>
          </ul>
          <p className="mt-8 text-sm text-muted">
            Looking for specs first?{" "}
            <Link href="/products" className="text-sky-deep underline-offset-2 hover:underline">
              Explore the door system
            </Link>
            .
          </p>
        </aside>
      </section>
    </div>
  );
}
