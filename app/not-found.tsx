import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "That URL doesn’t match anything on Altitude Doors.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/404" },
};

export default function NotFound() {
  return (
    <section className="bg-paper pt-16 sm:pt-18">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <p className="text-[11px] font-semibold tracking-widest text-sky-deep uppercase">
          404
        </p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-slate-deep sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
          That URL doesn&apos;t match anything on the site. Head back to the
          door system or start a quote.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center bg-slate px-5 py-3 text-[12px] font-semibold tracking-widest text-white uppercase"
          >
            Explore Products
          </Link>
          <Link
            href="/quote"
            className="inline-flex min-h-11 items-center border border-slate/20 px-5 py-3 text-[12px] font-semibold tracking-widest text-slate uppercase"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
