import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { site } from "@/content/site";

export function MobileCtaBar() {
  return (
    <div
      data-mobile-cta
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/95 p-3 backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-2 gap-2">
        <TrackedAnchor
          href={site.bookCallHref}
          ctaId="mobile_book_call"
          ctaText="Book a Call"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center border border-white/20 px-3 py-3 text-[12px] font-semibold tracking-widest text-white uppercase"
        >
          Book a Call
        </TrackedAnchor>
        <Link
          href="/quote"
          className="inline-flex min-h-12 items-center justify-center bg-sky px-3 py-3 text-[12px] font-semibold tracking-widest text-slate-deep uppercase"
        >
          Request Quote
        </Link>
      </div>
    </div>
  );
}
