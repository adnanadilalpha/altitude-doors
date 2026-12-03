import type { Metadata } from "next";
import Link from "next/link";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Tell us about your project and receive a detailed Altitude Doors quote within 24 business hours. Residential and contractor inquiries welcome.",
  alternates: {
    canonical: "/quote",
  },
};

export default function QuotePage() {
  return (
    <div className="bg-paper">
      <section className="bg-slate text-white">
        <div className="mx-auto max-w-295 px-5 py-14 sm:px-8 sm:py-16">
          <p className="font-heading text-sm font-semibold tracking-[0.24em] text-sky uppercase">
            24-hour response
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Request a Quote
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/75 sm:text-lg">
            Tell us about your project and we will put together a detailed
            quote. Prefer to talk? Call{" "}
            <a href={site.phoneHref} className="text-sky hover:underline">
              {site.phone}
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
            <li>Detailed quote within 24 business hours</li>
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
