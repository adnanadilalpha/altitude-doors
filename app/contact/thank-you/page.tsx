import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Message Received",
  description: "Thanks for contacting Altitude Doors. We’ll respond soon.",
  robots: { index: false, follow: false },
};

export default function ContactThankYouPage() {
  return (
    <section className="bg-paper pt-16 sm:pt-18">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <p className="text-[11px] font-semibold tracking-widest text-sky-deep uppercase">
          Message received
        </p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-slate-deep sm:text-5xl">
          Thank you — we&apos;ll be in touch.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted">
          Our team typically responds within 24 business hours. Need something
          sooner? Call{" "}
          <a href={site.phoneHref} className="text-sky-deep hover:underline">
            {site.phone}
          </a>{" "}
          or{" "}
          <a
            href={site.bookCallHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-deep hover:underline"
          >
            book a call
          </a>
          .
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center bg-slate px-5 py-3 text-[12px] font-semibold tracking-widest text-white uppercase"
          >
            Explore Products
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center border border-slate/20 px-5 py-3 text-[12px] font-semibold tracking-widest text-slate uppercase"
          >
            Back Home
          </Link>
        </div>
      </div>
    </section>
  );
}
