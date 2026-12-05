import Image from "next/image";
import { aboutPage } from "@/content/about";

export function AboutHowWeBuild() {
  const { build } = aboutPage;

  return (
    <section className="bg-chalk">
      <div className="mx-auto max-w-295 px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              {build.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] font-semibold tracking-tight text-slate-deep text-balance">
              {build.title}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              {build.body}
            </p>

            <ol className="mt-10 space-y-6">
              {build.steps.map((step) => (
                <li key={step.label}>
                  <p className="font-heading text-xl font-semibold tracking-tight text-slate-deep">
                    {step.label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div className="relative min-h-112 overflow-hidden bg-mist sm:min-h-140 lg:h-full lg:min-h-160">
              <Image
                src={build.image}
                alt={build.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
