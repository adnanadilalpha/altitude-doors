import { HomeQuoteForm } from "@/components/forms/HomeQuoteForm";
import { site } from "@/content/site";

const steps = [
  { index: "01", title: "Send the basics", body: "Name and email. Notes if you have them." },
  { index: "02", title: "We respond fast", body: "We reply within 24 business hours to discuss your quote." },
  { index: "03", title: "Install for life", body: "Matched system. Lifetime frame warranty." },
] as const;

export function Process() {
  return (
    <section
      id="quote"
      className="relative scroll-mt-16 overflow-hidden bg-slate-deep text-white sm:scroll-mt-18"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 85% 30%, rgba(86,174,216,0.16) 0%, rgba(86,174,216,0) 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-295 gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-10 lg:py-32">
        <div className="lg:col-span-6 lg:pr-6">
          <p className="text-[11px] font-semibold tracking-widest text-sky uppercase">
            Request a quote
          </p>
          <h2 className="mt-5 font-heading text-[clamp(3rem,7vw,5.75rem)] leading-[0.88] font-semibold tracking-tight">
            Your opening.
            <span className="block text-sky">Our number.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65">
            One short form for homeowners and contractors. We respond within
            24 business hours to discuss your quote—no runaround.
          </p>

          <ol className="mt-12 border-t border-white/15">
            {steps.map((step) => (
              <li
                key={step.index}
                className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-white/15 py-5"
              >
                <span className="font-heading text-sm font-semibold tracking-widest text-sky">
                  {step.index}
                </span>
                <div>
                  <p className="font-heading text-xl font-semibold tracking-tight">
                    {step.title}
                  </p>
                  <p className="mt-1 text-sm text-white/55">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-sm text-white/55">
            Rather talk it through?{" "}
            <a
              href={site.bookCallHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-sky decoration-2 underline-offset-4 transition-colors hover:text-sky"
            >
              Book a Call
            </a>
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative bg-chalk p-6 text-ink shadow-2xl shadow-black/40 sm:p-10">
            <span
              className="absolute inset-x-0 top-0 h-1 bg-sky"
              aria-hidden
            />
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-heading text-2xl font-semibold tracking-tight text-slate-deep sm:text-3xl">
                Start your quote
              </p>
              <p className="text-xs font-semibold tracking-widest text-muted uppercase">
                ~1 min
              </p>
            </div>
            <div className="mt-8">
              <HomeQuoteForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
