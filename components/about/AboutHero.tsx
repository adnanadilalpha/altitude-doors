import Image from "next/image";
import Link from "next/link";
import { aboutPage } from "@/content/about";

export function AboutHero() {
  const { hero } = aboutPage;

  return (
    <section className="relative isolate min-h-dvh overflow-hidden bg-slate-deep text-white">
      <div className="absolute inset-0">
        <Image
          src="/home/hero-house.jpg"
          alt="Altitude fiberglass entry door on a Colorado home"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_42%] sm:object-[center_36%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(15,18,24,0.72) 0%, rgba(15,18,24,0.28) 48%, rgba(15,18,24,0.08) 100%), linear-gradient(0deg, rgba(15,18,24,0.78) 0%, rgba(15,18,24,0.2) 48%, rgba(15,18,24,0.25) 100%)",
          }}
          aria-hidden
        />
      </div>

      <div className="relative mx-auto flex min-h-dvh max-w-295 flex-col justify-end px-5 pb-14 pt-28 sm:px-8 sm:pb-16 lg:pb-20">
        <p className="reveal text-[12px] font-semibold tracking-widest text-sky-bright uppercase">
          {hero.place} · Nationwide shipping
        </p>

        <h1 className="reveal reveal-delay-1 mt-3 font-heading text-[clamp(4.5rem,18vw,11rem)] leading-[0.78] font-semibold tracking-tight">
          {hero.title}
        </h1>

        <div className="reveal reveal-delay-2 mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="max-w-xl font-heading text-2xl leading-tight font-medium tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
              {hero.subtitle}
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
              {hero.body}
            </p>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <Link
              href="/quote"
              className="inline-flex min-h-12 w-fit items-center bg-sky px-7 py-3.5 text-[13px] font-semibold tracking-widest text-slate-deep uppercase transition-colors hover:bg-sky-bright"
            >
              Get My Quote
            </Link>
            <a
              href="#why-fiberglass"
              className="group inline-flex w-fit text-[13px] font-semibold tracking-widest text-white uppercase"
            >
              See why
              <span
                aria-hidden
                className="ml-2 inline-block transition-transform group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
