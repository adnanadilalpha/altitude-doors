import Link from "next/link";
import { site } from "@/content/site";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/95 p-3 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={site.phoneHref}
          className="inline-flex min-h-12 items-center justify-center border border-white/20 px-3 py-3 text-[12px] font-semibold tracking-widest text-white uppercase"
        >
          Call
        </a>
        <Link
          href="/#quote"
          className="inline-flex min-h-12 items-center justify-center bg-sky px-3 py-3 text-[12px] font-semibold tracking-widest text-slate-deep uppercase"
        >
          Get Quote
        </Link>
      </div>
    </div>
  );
}
