import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const form = await request.formData();

    if (String(form.get("company_website") || "").trim()) {
      return NextResponse.json({ ok: true });
    }

    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const location = String(form.get("location") || "").trim();
    const projectType = String(form.get("projectType") || "").trim();
    const audience = String(form.get("audience") || "").trim();
    const message = String(form.get("message") || "").trim();

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: "Please complete name and email." },
        { status: 400 },
      );
    }

    if (!message) {
      return NextResponse.json(
        { ok: false, error: "Please add a short message." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const payload = {
      name,
      email,
      phone,
      location,
      projectType,
      audience,
      message,
      submittedAt: new Date().toISOString(),
    };

    const resendKey = process.env.RESEND_API_KEY;
    const to = process.env.QUOTE_TO_EMAIL || "info@altitudedoors.com";

    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.QUOTE_FROM_EMAIL || "Altitude Doors <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject: `Quote request — ${name} (${audience || "lead"})`,
          text: [
            `New quote request from altitudedoors.com`,
            ``,
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            `Location: ${location || "—"}`,
            `Audience: ${audience || "—"}`,
            `Project type: ${projectType || "—"}`,
            ``,
            `Message:`,
            message,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        const detail = await res.text();
        console.error("Resend error", detail);
        return NextResponse.json(
          { ok: false, error: "Unable to send your request right now." },
          { status: 502 },
        );
      }
    } else if (process.env.NODE_ENV === "production") {
      console.error("[quote] RESEND_API_KEY is not configured");
      return NextResponse.json(
        { ok: false, error: "Unable to send your request right now." },
        { status: 503 },
      );
    } else {
      console.info("[quote]", payload);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok: false, error: "Unable to process your request." },
      { status: 500 },
    );
  }
}
