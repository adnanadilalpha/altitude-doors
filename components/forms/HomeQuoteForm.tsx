"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { trackGenerateLead } from "@/lib/analytics";

type Audience = "homeowner" | "contractor";

const inputClass =
  "mt-1.5 w-full border border-line bg-chalk px-3 py-3.5 text-base text-ink outline-none transition-[border-color] placeholder:text-muted/70 focus:border-sky";

export function HomeQuoteForm() {
  const router = useRouter();
  const [audience, setAudience] = useState<Audience>("homeowner");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("source", "quote");
    data.set("sourceLabel", "Homepage quote form");
    data.set("audience", audience);
    data.set(
      "projectType",
      audience === "contractor" ? "Trade / Contractor" : "Residential Renovation",
    );
    const details = String(data.get("message") || "").trim();
    data.set(
      "message",
      details ||
        `Homepage quote request (${audience}). Please follow up with sizing and finish options.`,
    );

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        body: data,
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Something went wrong. Please try again.");
      }
      trackGenerateLead({
        leadType: "quote",
        formId: "home_quote",
        audience,
        projectType: String(data.get("projectType") || "") || undefined,
      });
      router.push("/quote/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit quote.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative w-full" noValidate>
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ["homeowner", "Homeowner"],
            ["contractor", "Contractor"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setAudience(value)}
            aria-pressed={audience === value}
            className={`min-h-11 w-full px-4 py-3 text-[13px] font-semibold tracking-widest uppercase transition-colors ${
              audience === value
                ? "bg-slate-deep text-white"
                : "border border-line bg-chalk text-slate hover:border-slate-deep/40"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="hq-name" className="block text-sm font-medium text-slate-deep">
            Name <span className="text-sky-deep">*</span>
          </label>
          <input
            id="hq-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="hq-email" className="block text-sm font-medium text-slate-deep">
            Email <span className="text-sky-deep">*</span>
          </label>
          <input
            id="hq-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="jane@email.com"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="hq-phone" className="block text-sm font-medium text-slate-deep">
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="hq-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="For a faster call-back"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="hq-message" className="block text-sm font-medium text-slate-deep">
            Project notes <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="hq-message"
            name="message"
            rows={3}
            placeholder={
              audience === "contractor"
                ? "Openings, quantities, timeline…"
                : "Door style, finish, timeline…"
            }
            className={`${inputClass} resize-y`}
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="hq-attachments"
            className="block text-sm font-medium text-slate-deep"
          >
            Attachments{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="hq-attachments"
            name="attachments"
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.webp,.heic,.doc,.docx,application/pdf,image/*"
            className={`${inputClass} file:mr-3 file:border-0 file:bg-mist file:px-3 file:py-1.5 file:text-xs file:font-semibold file:tracking-widest file:text-slate file:uppercase`}
          />
          <p className="mt-1.5 text-xs text-muted">
            Plans, photos, or specs — up to 5 files, 5MB each (PDF, Word, or
            images).
          </p>
        </div>
      </div>

      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden
      />

      {error ? (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-7 flex min-h-12 w-full items-center justify-center bg-sky px-7 py-3.5 text-[13px] font-semibold tracking-widest text-slate-deep uppercase transition-colors hover:bg-sky-bright disabled:opacity-60"
      >
        {pending ? "Sending…" : "Get My Quote"}
      </button>
      <p className="mt-3 text-sm text-muted">
        We’ll reply within 24 business hours.
      </p>
    </form>
  );
}
