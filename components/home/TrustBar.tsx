import Link from "next/link";

const items = [
  { value: "30+", label: "Years building doors" },
  { value: "1", label: "Complete fiberglass system", href: "/products" },
  { value: "∞", label: "Lifetime frame warranty", href: "/warranty" },
  { value: "US", label: "Shipped nationwide from Pueblo" },
] as const;

export function TrustBar() {
  return (
    <section
      aria-label="Altitude credentials"
      className="border-b border-line bg-chalk"
    >
      <div className="mx-auto grid max-w-295 grid-cols-2 gap-px bg-line sm:grid-cols-4">
        {items.map((item) => {
          const className =
            "flex flex-col justify-center gap-1 bg-chalk px-5 py-7 sm:px-8 sm:py-9";
          const content = (
            <>
              <span className="font-heading text-3xl font-semibold tracking-tight text-slate-deep sm:text-4xl">
                {item.value}
              </span>
              <span className="text-sm leading-snug text-muted">{item.label}</span>
            </>
          );

          if ("href" in item) {
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`${className} transition-colors hover:bg-paper`}
              >
                {content}
              </Link>
            );
          }

          return (
            <div key={item.label} className={className}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
