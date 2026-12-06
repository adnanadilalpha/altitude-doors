"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { trackGenerateLead } from "@/lib/analytics";

type Audience = "homeowner" | "contractor";

export function QuoteForm() {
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
    data.set("sourceLabel", "Quote page");
    data.set("audience", audience);
    const projectType = String(data.get("projectType") || "").trim();
    const details = String(data.get("message") || "").trim();
    data.set(
      "message",
      details ||
        `Quote page request (${audience}). Please follow up with sizing and finish options.`,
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
        formId: "quote_page",
        audience,
        projectType: projectType || undefined,
      });
      router.push("/quote/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit quote.");
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative border border-slate/10 bg-white p-6 sm:p-8"
      noValidate
    >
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
            aria-pressed={audience === value}
            onClick={() => setAudience(value)}
            className={`px-4 py-3 font-heading text-sm font-semibold tracking-widest uppercase transition-colors ${
              audience === value
                ? "bg-slate text-white"
                : "bg-mist text-slate hover:bg-slate/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required autoComplete="name" />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Field
          label="Phone (optional)"
          name="phone"
          type="tel"
          autoComplete="tel"
        />
        <Field label="City / State" name="location" autoComplete="address-level2" />
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate" htmlFor="projectType">
            Project type
          </label>
          <select
            id="projectType"
            name="projectType"
            className="mt-1.5 w-full border border-slate/15 bg-paper px-3 py-3 text-sm outline-none focus:border-sky"
            defaultValue="Residential Renovation"
          >
            <option>Residential New Build</option>
            <option>Residential Renovation</option>
            <option>Commercial</option>
            <option>Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate" htmlFor="message">
            Project details{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className="mt-1.5 w-full border border-slate/15 bg-paper px-3 py-3 text-sm outline-none focus:border-sky"
            placeholder={
              audience === "contractor"
                ? "Quantities, openings, timeline, delivery needs…"
                : "Door style, finish preferences, timeline…"
            }
          />
        </div>
        <div className="sm:col-span-2">
          <label
            className="block text-sm font-medium text-slate"
            htmlFor="attachments"
          >
            Attachments{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="attachments"
            name="attachments"
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.webp,.heic,.doc,.docx,application/pdf,image/*"
            className="mt-1.5 w-full border border-slate/15 bg-paper px-3 py-3 text-sm text-slate file:mr-3 file:border-0 file:bg-mist file:px-3 file:py-1.5 file:text-xs file:font-semibold file:tracking-widest file:text-slate file:uppercase outline-none focus:border-sky"
          />
          <p className="mt-1.5 text-xs text-muted">
            Plans, photos, or specs — up to 5 files, 5MB each (PDF, Word, or
            images).
          </p>
        </div>
      </div>

      {/* Honeypot */}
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
        className="mt-6 w-full bg-sky px-5 py-3.5 font-heading text-sm font-semibold tracking-widest text-slate-deep uppercase transition-colors hover:bg-sky-bright disabled:opacity-60"
      >
        {pending ? "Sending…" : "Get My Quote"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate" htmlFor={name}>
        {label}
        {required ? <span className="text-sky-deep"> *</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-1.5 w-full border border-slate/15 bg-paper px-3 py-3 text-sm outline-none focus:border-sky"
      />
    </div>
  );
}
