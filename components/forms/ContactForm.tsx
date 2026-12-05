"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { contactTopics } from "@/content/pages/contact";
import { trackGenerateLead } from "@/lib/analytics";

export function ContactForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") || "").trim();
    const lastName = String(data.get("lastName") || "").trim();
    const company = String(data.get("company") || "").trim();
    const topic = String(data.get("topic") || "").trim();
    const details = String(data.get("message") || "").trim();

    data.set("name", [firstName, lastName].filter(Boolean).join(" "));
    data.set("source", "contact");
    data.set("sourceLabel", "Contact page");
    data.set("company", company);
    data.set("projectType", topic || "General Inquiry");
    data.set(
      "audience",
      topic === "Become a Dealer" ? "contractor" : "contact",
    );
    data.set(
      "message",
      details || "Contact page inquiry. Please follow up.",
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
        leadType: "contact",
        formId: "contact_page",
        audience: topic === "Become a Dealer" ? "contractor" : "contact",
        projectType: topic || undefined,
      });
      router.push("/contact/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send message.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="First Name"
          name="firstName"
          required
          autoComplete="given-name"
        />
        <Field
          label="Last Name"
          name="lastName"
          required
          autoComplete="family-name"
        />
        <Field
          label="Email Address"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Field
          label="Phone Number"
          name="phone"
          type="tel"
          autoComplete="tel"
        />
        <div className="sm:col-span-2">
          <Field label="Company Name" name="company" autoComplete="organization" />
        </div>
        <div className="sm:col-span-2">
          <label
            className="block text-sm font-medium text-slate-deep"
            htmlFor="topic"
          >
            How can we help?
            <span className="text-sky-deep"> *</span>
          </label>
          <select
            id="topic"
            name="topic"
            required
            defaultValue=""
            className="mt-1.5 w-full border border-line bg-paper px-3 py-3 text-sm text-slate-deep outline-none transition-colors focus:border-sky"
          >
            <option value="" disabled>
              How can we help?
            </option>
            {contactTopics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label
            className="block text-sm font-medium text-slate-deep"
            htmlFor="message"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className="mt-1.5 w-full border border-line bg-paper px-3 py-3 text-sm text-slate-deep outline-none transition-colors focus:border-sky"
            placeholder="Tell us about your project or question…"
          />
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
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-slate-deep px-7 py-3.5 text-[13px] font-semibold tracking-widest text-white uppercase transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Submit"}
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
      <label className="block text-sm font-medium text-slate-deep" htmlFor={name}>
        {label}
        {required ? <span className="text-sky-deep"> *</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-1.5 w-full border border-line bg-paper px-3 py-3 text-sm text-slate-deep outline-none transition-colors focus:border-sky"
      />
    </div>
  );
}
