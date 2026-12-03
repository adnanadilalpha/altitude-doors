import { testimonials } from "@/content/site";

function Initials({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <span
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-sky/15 font-heading text-sm font-semibold tracking-wide text-sky-deep"
      aria-hidden
    >
      {initials}
    </span>
  );
}

export function Testimonials() {
  const [featured, ...rest] = testimonials;

  return (
    <section className="bg-chalk" aria-label="Customer stories">
      <div className="mx-auto max-w-295 px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-sky-deep uppercase">
              Social proof
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-slate-deep sm:text-4xl">
              Builders and homeowners say it plainly.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted sm:text-right">
            Real installs. Real feedback. No stock reviews.
          </p>
        </div>

        <figure className="mt-12 border-t border-line pt-12">
          <blockquote className="max-w-3xl font-heading text-[clamp(1.5rem,3.5vw,2.75rem)] leading-[1.15] font-medium tracking-tight text-slate-deep text-balance">
            “{featured.quote}”
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-3">
            <Initials name={featured.name} />
            <div>
              <p className="text-sm font-semibold text-slate-deep">
                {featured.name}
              </p>
              <p className="text-sm text-muted">{featured.place}</p>
            </div>
          </figcaption>
        </figure>

        {rest.length > 0 ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {rest.map((item) => (
              <figure
                key={item.name}
                className="border border-line bg-paper p-6 sm:p-8"
              >
                <blockquote className="text-[15px] leading-relaxed text-slate">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Initials name={item.name} />
                  <div>
                    <p className="text-sm font-semibold text-slate-deep">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted">{item.place}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
