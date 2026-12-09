import Link from "next/link";
import type { PageContent } from "@/content/pages/types";
import { site } from "@/content/site";

export function SimplePage({ page }: { page: PageContent }) {
  return (
    <div className="bg-paper pt-16 sm:pt-18">
      <section className="bg-slate-deep text-white">
        <div className="mx-auto max-w-295 px-5 py-14 sm:px-8 sm:py-16">
          {page.eyebrow ? (
            <p className="text-[12px] font-semibold tracking-widest text-sky uppercase">
              {page.eyebrow}
            </p>
          ) : null}
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            {page.title}
          </h1>
          {page.highlights?.length ? (
            <dl className="mt-8 grid max-w-3xl gap-x-10 gap-y-6 sm:grid-cols-2">
              {page.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] tracking-widest text-sky uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/80">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {page.intro}
          </p>
          <Link
            href="/quote"
            className="mt-8 inline-flex min-h-11 items-center bg-sky px-6 py-3 text-[12px] font-semibold tracking-widest text-slate-deep uppercase transition-colors hover:bg-sky-bright"
          >
            Get My Quote
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-295 space-y-14 px-5 py-14 sm:px-8 sm:py-16">
        {page.sections.map((section, sectionIndex) => (
          <section
            key={section.id ?? section.title ?? `section-${sectionIndex}`}
            id={section.id}
            className="scroll-mt-20"
          >
            {section.title ? (
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-slate-deep">
                {section.title}
              </h2>
            ) : null}
            {section.body ? (
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
                {section.body}
              </p>
            ) : null}

            {section.blocks?.map((block, index) => {
              if (block.type === "paragraph") {
                return (
                  <p
                    key={`${section.title}-p-${index}`}
                    className="mt-4 max-w-3xl text-base leading-relaxed text-muted"
                  >
                    {block.text}
                  </p>
                );
              }
              if (block.type === "list") {
                return (
                  <ul
                    key={`${section.title}-l-${index}`}
                    className="mt-5 max-w-3xl space-y-2"
                  >
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-base leading-relaxed text-muted"
                      >
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-sky" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "table") {
                return (
                  <div
                    key={`${section.title}-t-${index}`}
                    className="mt-6 overflow-x-auto border border-line"
                  >
                    <table className="min-w-full text-left text-sm">
                      <thead className="bg-mist">
                        <tr>
                          {block.headers.map((header) => (
                            <th
                              key={header}
                              className="px-4 py-3 font-semibold tracking-wide text-slate-deep"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row) => (
                          <tr key={row.join("-")} className="border-t border-line">
                            {row.map((cell) => (
                              <td key={cell} className="px-4 py-3 text-muted">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              return (
                <Link
                  key={`${section.title}-c-${index}`}
                  href={block.href}
                  className="mt-6 inline-flex min-h-11 items-center bg-slate-deep px-6 py-3 text-[12px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-slate"
                >
                  {block.label}
                </Link>
              );
            })}

            {section.links ? (
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block border border-line bg-chalk p-5 transition-colors hover:border-sky"
                    >
                      <span className="font-heading text-xl font-semibold tracking-tight text-slate-deep">
                        {link.label}
                      </span>
                      {link.body ? (
                        <span className="mt-2 block text-sm leading-relaxed text-muted">
                          {link.body}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <p className="border-t border-line pt-8 text-sm text-muted">
          Prefer to talk?{" "}
          <a
            href={site.bookCallHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-deep"
          >
            Book a Call
          </a>{" "}
          or email{" "}
          <a href={site.emailHref} className="font-semibold text-slate-deep">
            {site.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
