import { NextResponse } from "next/server";
import {
  sendLeadEmail,
  type LeadAttachment,
  type LeadSource,
} from "@/lib/mail";

const MAX_FILES = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_TOTAL_BYTES = 15 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

async function collectAttachments(
  form: FormData,
): Promise<{ attachments: LeadAttachment[]; error?: string }> {
  const entries = form
    .getAll("attachments")
    .filter((value): value is File => value instanceof File && value.size > 0);

  if (entries.length === 0) return { attachments: [] };

  if (entries.length > MAX_FILES) {
    return {
      attachments: [],
      error: `Please attach at most ${MAX_FILES} files.`,
    };
  }

  let total = 0;
  const attachments: LeadAttachment[] = [];

  for (const file of entries) {
    if (file.size > MAX_FILE_BYTES) {
      return {
        attachments: [],
        error: `Each file must be under ${MAX_FILE_BYTES / (1024 * 1024)}MB.`,
      };
    }

    const type = file.type || "application/octet-stream";
    if (!ALLOWED_TYPES.has(type)) {
      return {
        attachments: [],
        error: "Attachments must be PDF, Word, or image files.",
      };
    }

    total += file.size;
    if (total > MAX_TOTAL_BYTES) {
      return {
        attachments: [],
        error: "Total attachment size must stay under 15MB.",
      };
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    attachments.push({
      filename: file.name.replace(/[^\w.\- ()[\]]+/g, "_").slice(0, 120) || "attachment",
      contentType: type,
      content: buffer,
    });
  }

  return { attachments };
}

/** Googlebot / accidental crawls — hard 404, not 405 Method Not Allowed. */
export function GET() {
  return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
}

export function HEAD() {
  return new NextResponse(null, { status: 404 });
}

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
    const company = String(form.get("company") || "").trim();
    const message = String(form.get("message") || "").trim();
    const sourceRaw = String(form.get("source") || "quote").trim();
    const source: LeadSource = sourceRaw === "contact" ? "contact" : "quote";
    const sourceLabel =
      String(form.get("sourceLabel") || "").trim() ||
      (source === "contact" ? "Contact page" : "Quote form");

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

    const { attachments, error: attachmentError } =
      source === "quote"
        ? await collectAttachments(form)
        : { attachments: [] as LeadAttachment[] };

    if (attachmentError) {
      return NextResponse.json(
        { ok: false, error: attachmentError },
        { status: 400 },
      );
    }

    const payload = {
      source,
      sourceLabel,
      name,
      email,
      phone,
      location,
      projectType,
      audience,
      company,
      message,
      submittedAt: new Date().toISOString(),
      attachments,
    };

    try {
      const provider = await sendLeadEmail(payload);

      if (!provider) {
        if (process.env.NODE_ENV === "production") {
          console.error(
            "[quote] No mail provider configured (set GMAIL_USER + GMAIL_APP_PASSWORD)",
          );
          return NextResponse.json(
            { ok: false, error: "Unable to send your request right now." },
            { status: 503 },
          );
        }

        console.info("[lead] (dev, no mail provider)", {
          ...payload,
          attachments: attachments.map((file) => ({
            filename: file.filename,
            contentType: file.contentType,
            bytes: file.content.length,
          })),
        });
      }
    } catch (error) {
      console.error("[lead] send failed", error);
      return NextResponse.json(
        { ok: false, error: "Unable to send your request right now." },
        { status: 502 },
      );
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
