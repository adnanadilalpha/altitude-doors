import Image from "next/image";
import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { footerLinks, nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-24 text-white md:pb-0">
      <div className="mx-auto max-w-295 px-5 pt-20 sm:px-8 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Altitude Doors home" className="inline-block">
              <Image
                src="/brand/logo-light.png"
                alt="Altitude Fiberglass Doors"
                width={200}
                height={75}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-white/55">
              Complete fiberglass entry door systems, engineered and finished in
              Pueblo, Colorado. Shipped nationwide.
            </p>
            <TrackedAnchor
              href={site.phoneHref}
              ctaId="footer_phone"
              ctaText={site.phone}
              className="mt-8 inline-block font-heading text-3xl font-semibold tracking-tight transition-colors hover:text-sky sm:text-4xl"
            >
              {site.phone}
            </TrackedAnchor>
            <a
              href={site.emailHref}
              className="mt-2 block text-sm text-white/60 transition-colors hover:text-sky"
            >
              {site.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[11px] font-semibold tracking-widest text-white/40 uppercase">
                Products
              </p>
              <ul className="mt-5 space-y-3">
                {(nav[0].children ?? []).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/75 transition-colors hover:text-sky"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-widest text-white/40 uppercase">
                Company
              </p>
              <ul className="mt-5 space-y-3">
                {footerLinks.map((link) => {
                  const external = link.href.startsWith("http");
                  return (
                    <li key={link.href}>
                      {external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-white/75 transition-colors hover:text-sky"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-white/75 transition-colors hover:text-sky"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-semibold tracking-widest text-white/40 uppercase">
                Visit
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/75">
                {site.location.city}, {site.location.region}
                <br />
                <span className="text-white/45">{site.hours}</span>
              </p>
              <Link
                href="/quote"
                className="mt-6 inline-flex items-center text-[12px] font-semibold tracking-widest text-sky uppercase"
              >
                Start a quote
                <span aria-hidden className="ml-2">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <Image
            src="/brand/made-in-colorado.png"
            alt="Proudly made in Colorado"
            width={160}
            height={120}
            className="h-16 w-auto sm:h-18"
          />
        </div>
      </div>

      <p
        className="pointer-events-none mb-[-4vw] select-none px-3 text-center font-heading text-[23vw] leading-[0.72] font-semibold tracking-tighter text-white/8"
        aria-hidden
      >
        ALTITUDE
      </p>
    </footer>
  );
}
