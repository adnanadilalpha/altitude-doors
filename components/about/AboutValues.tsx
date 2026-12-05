import Image from "next/image";
import Link from "next/link";
import { aboutPage } from "@/content/about";

export function AboutValues() {
  const { system } = aboutPage;

  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-295 px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              {system.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-[clamp(2rem,5vw,3.75rem)] leading-[0.95] font-semibold tracking-tight text-slate-deep text-balance">
              {system.title}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg lg:col-span-5">
            {system.body}
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {system.parts.map((part) => (
            <li key={part.label}>
              <Link
                href={part.href}
                className="group flex h-full flex-col bg-chalk transition-colors hover:bg-mist"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-mist">
                  <Image
                    src={part.image}
                    alt={part.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className="object-contain p-5 transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:p-7"
                  />
                </div>
                <div className="flex flex-1 flex-col px-4 py-4 sm:px-5 sm:py-5">
                  <span className="font-heading text-xl font-semibold tracking-tight text-slate-deep sm:text-2xl">
                    {part.label}
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">
                    {part.body}
                  </span>
                  <span
                    aria-hidden
                    className="mt-4 text-[12px] font-medium tracking-wide text-slate-deep/45 transition-colors group-hover:text-sky-deep"
                  >
                    View
                    <span className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
