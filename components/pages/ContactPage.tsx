import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { contactPage } from "@/content/pages/contact";

export function ContactPage() {
  const page = contactPage;

  return (
    <div className="bg-paper pt-16 sm:pt-18">
      <section className="bg-chalk">
        <div className="mx-auto grid max-w-295 gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-widest text-muted uppercase">
              {page.eyebrow}
            </p>
            <h1 className="mt-3 font-heading text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.95] font-semibold tracking-tight text-slate-deep text-balance">
              {page.title}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              {page.intro}
            </p>

            <h2 className="mt-12 font-heading text-2xl font-semibold tracking-tight text-slate-deep">
              {page.detailsTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {page.detailsNote}
            </p>

            <ul className="mt-8 border-t border-line">
              {page.details.map((item) => (
                <li
                  key={item.label}
                  className="grid gap-1 border-b border-line py-5 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-6"
                >
                  <p className="text-[11px] tracking-widest text-muted uppercase">
                    {item.label}
                  </p>
                  {"href" in item && item.href ? (
                    <a
                      href={item.href}
                      className="font-heading text-xl font-semibold tracking-tight text-slate-deep transition-colors hover:text-sky-deep"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-heading text-xl font-semibold tracking-tight text-slate-deep">
                      {item.value}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-muted">
              Prefer the quote form?{" "}
              <Link
                href="/quote"
                className="font-medium text-slate-deep underline-offset-2 hover:underline"
              >
                Request a quote
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-line bg-paper px-5 py-7 sm:px-8 sm:py-9">
              <h2 className="font-heading text-[clamp(1.6rem,3vw,2.15rem)] font-semibold tracking-tight text-slate-deep">
                {page.formTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Tell us how we can help. We respond within 24 business hours.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
