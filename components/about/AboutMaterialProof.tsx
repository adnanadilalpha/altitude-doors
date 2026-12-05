import { aboutPage } from "@/content/about";

export function AboutMaterialProof() {
  const { proof } = aboutPage;

  return (
    <section
      id={proof.id}
      className="scroll-mt-20 bg-slate-deep text-white"
    >
      <div className="mx-auto max-w-295 px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-[11px] tracking-widest text-sky uppercase">
            {proof.eyebrow}
          </p>
          <h2 className="mt-4 font-heading text-[clamp(2rem,5vw,3.75rem)] leading-[0.95] font-semibold tracking-tight text-balance">
            {proof.title}
          </h2>
        </div>

        <ul className="mt-14 border-t border-white/15">
          {proof.items.map((item) => (
            <li
              key={item.title}
              className="grid gap-4 border-b border-white/15 py-8 sm:grid-cols-12 sm:items-end sm:gap-8 sm:py-10"
            >
              <p className="font-heading text-[clamp(3.5rem,10vw,6.5rem)] leading-none font-semibold tracking-tight text-sky sm:col-span-3">
                {item.value}
              </p>
              <div className="sm:col-span-4">
                <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                  {item.title}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-white/60 sm:col-span-5 sm:text-right sm:text-lg">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
