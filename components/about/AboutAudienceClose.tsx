import Image from "next/image";
import Link from "next/link";
import { aboutPage } from "@/content/about";
import { site } from "@/content/site";

export function AboutAudienceClose() {
  const { paths, close } = aboutPage;

  return (
    <>
      <section aria-label="Who we build for" className="bg-slate-deep">
        <div className="grid lg:grid-cols-2">
          {paths.map((path) => (
            <Link
              key={path.who}
              href={path.href}
              className="group relative isolate flex min-h-120 flex-col justify-between overflow-hidden border-b border-white/10 px-6 py-12 sm:min-h-140 sm:px-10 sm:py-16 lg:min-h-dvh lg:border-r lg:border-b-0 lg:last:border-r-0"
            >
              <Image
                src={path.image}
                alt={path.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(15,18,24,0.94) 0%, rgba(15,18,24,0.5) 50%, rgba(15,18,24,0.28) 100%)",
                }}
                aria-hidden
              />

              <div className="relative text-white">
                <p className="text-[11px] font-medium tracking-widest text-sky uppercase">
                  {path.who}
                </p>
                <h2 className="mt-4 font-heading text-4xl leading-[0.92] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  {path.title}
                </h2>
              </div>

              <div className="relative text-white">
                <p className="max-w-sm text-base leading-relaxed text-white/70">
                  {path.body}
                </p>
                <span className="mt-10 inline-flex items-center text-[13px] font-semibold tracking-widest uppercase">
                  {path.cta}
                  <span
                    aria-hidden
                    className="ml-3 transition-transform group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-chalk">
        <div className="mx-auto grid max-w-295 gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              Next step
            </p>
            <h2 className="mt-3 max-w-xl font-heading text-[clamp(2rem,4.5vw,3.25rem)] leading-[0.98] font-semibold tracking-tight text-slate-deep">
              {close.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              {close.body}
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <Link
              href={close.ctaHref}
              className="inline-flex min-h-12 items-center justify-center bg-slate-deep px-7 py-3.5 text-[13px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-ink"
            >
              {close.cta}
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
    </>
  );
}
