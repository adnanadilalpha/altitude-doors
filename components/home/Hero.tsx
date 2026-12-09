import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-dvh overflow-hidden bg-slate-deep">
      <div className="absolute inset-0">
        <Image
          src="/home/hero-entry.jpg"
          alt="Black Altitude fiberglass entry door on a wood-and-stone Colorado home"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_42%] sm:object-[58%_40%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(15,18,24,0.58) 0%, rgba(15,18,24,0.2) 45%, rgba(15,18,24,0.04) 100%), linear-gradient(0deg, rgba(15,18,24,0.72) 0%, rgba(15,18,24,0.15) 45%, rgba(15,18,24,0.22) 100%)",
          }}
          aria-hidden
        />
      </div>

      <div className="relative mx-auto flex min-h-dvh max-w-295 flex-col justify-end px-5 pb-14 pt-28 sm:px-8 sm:pb-16 lg:pb-20">
        <p className="reveal text-[12px] font-semibold tracking-widest text-sky-bright uppercase">
          Pueblo, Colorado · Nationwide shipping
        </p>

        <p
          aria-hidden
          className="reveal reveal-delay-1 mt-3 font-heading text-[clamp(4.5rem,18vw,11rem)] leading-[0.78] font-semibold tracking-tight text-white"
        >
          ALTITUDE
        </p>

        <div className="reveal reveal-delay-2 mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="max-w-xl font-heading text-2xl leading-tight font-medium tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
              The last fiberglass entry door you install—one complete system.
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
              Frame, slab, trim, finish, hardware, and glass engineered
              together.{" "}
              <Link
                href="/warranty"
                className="underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-sky"
              >
                Lifetime warranty on frames
              </Link>
              . We respond in 24 hours.
            </p>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <Link
              href="#quote"
              className="hidden min-h-12 w-fit items-center bg-sky px-7 py-3.5 text-[13px] font-semibold tracking-widest text-slate-deep uppercase transition-colors hover:bg-sky-bright md:inline-flex"
            >
              Get My Quote
            </Link>
            <Link
              href="/products"
              className="group inline-flex w-fit text-[13px] font-semibold tracking-widest text-white uppercase"
            >
              See the system
              <span
                aria-hidden
                className="ml-2 inline-block transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        <dl className="reveal reveal-delay-3 mt-12 grid grid-cols-1 gap-4 border-t border-white/20 pt-6 sm:grid-cols-3 sm:gap-8">
          <div>
            <dt className="text-[11px] tracking-widest text-white/45 uppercase">
              Experience
            </dt>
            <dd className="mt-1 font-heading text-xl font-semibold tracking-tight text-white">
              30+ years
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-widest text-white/45 uppercase">
              Warranty
            </dt>
            <dd className="mt-1 font-heading text-xl font-semibold tracking-tight text-white">
              Lifetime on frames
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-widest text-white/45 uppercase">
              Response
            </dt>
            <dd className="mt-1 font-heading text-xl font-semibold tracking-tight text-white">
              Respond in 24 hours
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
