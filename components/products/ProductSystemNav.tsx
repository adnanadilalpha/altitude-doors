import Link from "next/link";
import { productNav } from "@/content/pages/product-nav";

export function ProductSystemNav({ current }: { current: string }) {
  return (
    <nav
      aria-label="Product system"
      className="border-b border-line/70 bg-chalk"
    >
      <div className="mx-auto flex max-w-295 items-center gap-6 overflow-x-auto px-5 max-md:mask-fade-r sm:px-8">
        <p className="hidden shrink-0 text-[11px] tracking-widest text-muted uppercase md:block">
          System
        </p>
        <div className="flex min-w-0 flex-1 gap-0.5 sm:justify-end">
          {productNav.map((item) => {
            const active =
              current === item.href ||
              (item.href !== "/products" && current.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative shrink-0 px-3 py-3.5 text-[12px] font-medium tracking-wide transition-colors sm:px-3.5 ${
                  active
                    ? "text-slate-deep"
                    : "text-muted hover:text-slate-deep"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden
                    className="absolute inset-x-3 bottom-0 h-px bg-slate-deep"
                  />
                ) : null}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
