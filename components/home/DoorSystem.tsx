import Image from "next/image";
import Link from "next/link";

const parts = [
  { label: "Frames", href: "/frame-system" },
  { label: "Slabs", href: "/slabs" },
  { label: "Finishes", href: "/finishes" },
  { label: "Hardware", href: "/hardware" },
  { label: "Glass", href: "/glass" },
] as const;

const comparison = [
  {
    material: "Wood",
    points: ["Warps & swells", "High maintenance", "Rot risk"],
  },
  {
    material: "Steel",
    points: ["Dents easily", "Rusts at edges", "Conducts cold"],
  },
  {
    material: "Altitude Fiberglass",
    points: [
      "Won’t warp or dent",
      "Lifetime frame warranty",
      "500× less conductive than aluminum",
    ],
    featured: true,
  },
] as const;

export function DoorSystem() {
  return (
    <section className="bg-paper">
      <div className="border-b border-line bg-mist">
        <div className="mx-auto max-w-295 px-5 pt-16 sm:px-8 sm:pt-20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-xl font-heading text-4xl leading-none font-semibold tracking-tight text-slate-deep sm:text-5xl lg:text-6xl">
              One system.
              <span className="block text-slate">Every opening.</span>
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted lg:text-right">
              Frame, slab, trim, hardware, and glass—engineered together, finished
              with TruCoat, shipped as a matched assembly.
            </p>
          </div>

          {/* Conversion: browse by component → deeper product intent */}
          <nav
            aria-label="System components"
            className="mt-10 flex flex-wrap gap-x-1 gap-y-2 border-y border-line py-4"
          >
            {parts.map((part, index) => (
              <span key={part.href} className="flex items-center">
                {index > 0 ? (
                  <span className="mx-3 text-line" aria-hidden>
                    /
                  </span>
                ) : null}
                <Link
                  href={part.href}
                  className="text-[13px] font-semibold tracking-widest text-slate-deep uppercase transition-colors hover:text-sky-deep"
                >
                  {part.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>

        <div className="relative mx-auto mt-8 aspect-4/3 max-w-295 sm:aspect-2/1">
          <Image
            src="/home/system-cross-section.png"
            alt="Altitude Builder Vue door assembly cross-section showing fiberglass frame, slab, and hardware"
            fill
            sizes="100vw"
            className="object-contain object-bottom px-4 sm:px-8"
          />
        </div>
      </div>

      {/* Objection handler — material truth sells the quote */}
      <div className="mx-auto max-w-295 px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h3 className="max-w-lg font-heading text-3xl leading-tight font-semibold tracking-tight text-slate-deep sm:text-4xl lg:text-5xl">
            What you put in the opening is the whole story.
          </h3>
          <Link
            href="/quote"
            className="inline-flex w-fit bg-slate-deep px-6 py-3.5 text-[13px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-slate"
          >
            Quote the system
          </Link>
        </div>

        <div className="mt-14 grid gap-px bg-line md:grid-cols-3">
          {comparison.map((col) => (
            <div
              key={col.material}
              className={`px-6 py-8 sm:px-8 sm:py-10 ${
                "featured" in col && col.featured
                  ? "bg-slate-deep text-white"
                  : "bg-chalk text-slate-deep"
              }`}
            >
              <p
                className={`text-[11px] font-medium tracking-widest uppercase ${
                  "featured" in col && col.featured ? "text-sky" : "text-muted"
                }`}
              >
                {"featured" in col && col.featured ? "Choose this" : "Typical"}
              </p>
              <h4 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                {col.material}
              </h4>
              <ul className="mt-6 space-y-3">
                {col.points.map((point) => (
                  <li
                    key={point}
                    className={`text-sm leading-snug ${
                      "featured" in col && col.featured
                        ? "text-white/75"
                        : "text-muted"
                    }`}
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link
            href="/about"
            className="group text-[13px] font-semibold tracking-widest text-slate-deep uppercase"
          >
            Why fiberglass wins
            <span
              aria-hidden
              className="ml-2 inline-block transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
          <Link
            href="/products"
            className="text-[13px] font-semibold tracking-widest text-muted uppercase transition-colors hover:text-slate-deep"
          >
            Full system specs
          </Link>
        </div>
      </div>

      {/* Proof visual — single immersive chapter, not three template cards */}
      <div className="relative min-h-120 overflow-hidden lg:min-h-140">
        <Image
          src="/home/feature-2.png"
          alt="Altitude door system built for all-weather performance"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(15,18,24,0.88) 0%, rgba(15,18,24,0.45) 55%, rgba(15,18,24,0.15) 100%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-120 max-w-295 flex-col justify-end px-5 py-16 sm:px-8 lg:min-h-140 lg:py-20">
          <p className="text-[11px] font-medium tracking-widest text-sky uppercase">
            Built for real weather
          </p>
          <p className="mt-4 max-w-lg font-heading text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Lifetime on the frame. Decades on the curb appeal.
          </p>
          <Link
            href="/warranty"
            className="mt-8 inline-flex w-fit text-[13px] font-semibold tracking-widest text-white uppercase underline decoration-sky decoration-2 underline-offset-8"
          >
            Read the warranty
          </Link>
        </div>
      </div>
    </section>
  );
}
