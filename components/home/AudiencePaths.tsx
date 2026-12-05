import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

const paths = [
  {
    title: "Homeowners",
    body: "The last door you buy—custom TruCoat finishes, multipoint security, and energy that shows up on the bill.",
    href: "/quote",
    cta: "Get My Quote",
    detail: "Most quotes start here",
    image: "/home/feature-1.png",
    alt: "Altitude fiberglass entry door on a residential home",
    outcomes: [
      "Factory-matched finish",
      "24-hour response",
      "Lifetime frame warranty",
    ],
  },
  {
    title: "Contractors",
    body: "Standard dimensions, matched assemblies, and shipping from Pueblo that keeps crews moving.",
    href: "/for-contractors",
    cta: "Open trade resources",
    detail: "Built for the job site",
    image: "/home/feature-3.png",
    alt: "Precision-built Altitude fiberglass door components",
    outcomes: ["Trade pricing", "Callback-free installs", "Opening schedules welcome"],
  },
] as const;

export function AudiencePaths() {
  return (
    <section aria-label="Choose your path" className="bg-slate-deep">
      <div className="grid lg:grid-cols-2">
        {paths.map((path) => (
          <Link
            key={path.title}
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
                {path.detail}
              </p>
              <h2 className="mt-4 font-heading text-5xl leading-[0.9] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                {path.title}
              </h2>
            </div>

            <div className="relative text-white">
              <p className="max-w-sm text-base leading-relaxed text-white/70">
                {path.body}
              </p>
              <ul className="mt-6 space-y-2">
                {path.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/80"
                  >
                    <span className="h-px w-4 bg-sky" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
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

      <div className="border-t border-white/10 px-5 py-5 text-center sm:px-8">
        <a
          href={site.bookCallHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] font-semibold tracking-widest text-white/70 uppercase transition-colors hover:text-sky"
        >
          Prefer to talk? Book a Call
        </a>
      </div>
    </section>
  );
}
