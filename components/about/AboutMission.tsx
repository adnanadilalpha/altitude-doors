import { aboutPage } from "@/content/about";

export function AboutMission() {
  const { thesis } = aboutPage;

  return (
    <section className="bg-chalk">
      <div className="mx-auto max-w-295 px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <p className="max-w-4xl font-heading text-[clamp(1.85rem,4.5vw,3.5rem)] leading-[1.05] font-semibold tracking-tight text-slate-deep text-balance">
          {thesis.lead}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {thesis.body}
        </p>
      </div>
    </section>
  );
}
