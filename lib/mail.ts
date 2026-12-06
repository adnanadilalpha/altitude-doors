import nodemailer from "nodemailer";

export type LeadSource = "quote" | "contact";

export type LeadAttachment = {
  filename: string;
  contentType: string;
  content: Buffer;
};

export type LeadMailPayload = {
  source: LeadSource;
  sourceLabel: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  projectType: string;
  audience: string;
  company: string;
  message: string;
  submittedAt: string;
  attachments?: LeadAttachment[];
};

const brand = {
  ink: "#16191f",
  slate: "#2a3038",
  sky: "#56aed8",
  chalk: "#f4f6f8",
  muted: "#5b6a63",
  line: "#e2e6ea",
  white: "#ffffff",
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function sourceMeta(source: LeadSource) {
  if (source === "contact") {
    return {
      badge: "CONTACT",
      title: "New contact inquiry",
      accent: brand.sky,
      subjectPrefix: "[Contact]",
    };
  }

  return {
    badge: "QUOTE",
    title: "New quote request",
    accent: brand.ink,
    subjectPrefix: "[Quote]",
  };
}

function rowsFor(payload: LeadMailPayload) {
  const rows: { label: string; value: string }[] = [
    { label: "Name", value: payload.name },
    { label: "Email", value: payload.email },
    { label: "Phone", value: payload.phone || "—" },
  ];

  if (payload.source === "contact") {
    rows.push(
      { label: "Company", value: payload.company || "—" },
      { label: "Topic", value: payload.projectType || "—" },
    );
  } else {
    rows.push(
      { label: "Audience", value: payload.audience || "—" },
      { label: "Project type", value: payload.projectType || "—" },
      { label: "Location", value: payload.location || "—" },
    );
  }

  rows.push(
    { label: "Source", value: payload.sourceLabel },
    { label: "Submitted", value: payload.submittedAt },
  );

  if (payload.attachments?.length) {
    rows.push({
      label: "Attachments",
      value: payload.attachments.map((file) => file.filename).join(", "),
    });
  }

  return rows;
}

export function buildLeadText(payload: LeadMailPayload) {
  const meta = sourceMeta(payload.source);
  const lines = [
    `${meta.title} — altitudedoors.com`,
    ``,
    ...rowsFor(payload).map((row) => `${row.label}: ${row.value}`),
    ``,
    `Message:`,
    payload.message,
  ];
  return lines.join("\n");
}

export function buildLeadHtml(payload: LeadMailPayload) {
  const meta = sourceMeta(payload.source);
  const rows = rowsFor(payload)
    .map(
      (row) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid ${brand.line};width:34%;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${brand.muted};font-family:Arial,Helvetica,sans-serif;vertical-align:top;">
          ${escapeHtml(row.label)}
        </td>
        <td style="padding:10px 0;border-bottom:1px solid ${brand.line};font-size:15px;line-height:1.45;color:${brand.ink};font-family:Arial,Helvetica,sans-serif;vertical-align:top;">
          ${
            row.label === "Email"
              ? `<a href="mailto:${escapeHtml(row.value)}" style="color:${brand.sky};text-decoration:none;">${escapeHtml(row.value)}</a>`
              : escapeHtml(row.value)
          }
        </td>
      </tr>`,
    )
    .join("");

  const replyHref = `mailto:${encodeURIComponent(payload.email)}?subject=${encodeURIComponent(`Re: your Altitude Doors ${payload.source}`)}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(meta.title)}</title>
</head>
<body style="margin:0;padding:0;background:${brand.chalk};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    ${escapeHtml(meta.title)} from ${escapeHtml(payload.name)} — ${escapeHtml(payload.sourceLabel)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${brand.chalk};padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${brand.white};border:1px solid ${brand.line};">
          <tr>
            <td style="padding:28px 28px 20px;border-bottom:1px solid ${brand.line};">
              <p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${meta.accent};font-weight:700;">
                ${meta.badge}
              </p>
              <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:1.25;color:${brand.ink};font-weight:700;">
                ${escapeHtml(meta.title)}
              </h1>
              <p style="margin:10px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:${brand.muted};">
                ${escapeHtml(payload.sourceLabel)}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${rows}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 28px 8px;">
              <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${brand.muted};">
                Message
              </p>
              <div style="padding:16px 18px;background:${brand.chalk};border:1px solid ${brand.line};font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:${brand.ink};white-space:pre-wrap;">
${escapeHtml(payload.message)}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px 28px;">
              <a href="${replyHref}" style="display:inline-block;background:${brand.ink};color:${brand.white};text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;font-weight:700;padding:14px 22px;">
                Reply to ${escapeHtml(payload.name.split(" ")[0] || "lead")}
              </a>
            </td>
          </tr>
        </table>
        <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:${brand.muted};">
          Altitude Doors · Pueblo, CO · Reply goes to the visitor
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function subjectForLead(payload: LeadMailPayload) {
  const meta = sourceMeta(payload.source);
  const who = payload.name || "Unknown";
  const detail =
    payload.source === "contact"
      ? payload.projectType || "General inquiry"
      : payload.audience || "lead";
  return `${meta.subjectPrefix} ${who} — ${detail}`;
}

async function sendWithGmail(payload: LeadMailPayload, toOverride?: string) {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const to =
    toOverride?.trim() ||
    process.env.QUOTE_TO_EMAIL?.trim() ||
    user ||
    "info@altitudedoors.com";

  if (!user || !pass) return null;

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `Altitude Doors <${user}>`,
    to,
    replyTo: payload.email,
    subject: subjectForLead(payload),
    text: buildLeadText(payload),
    html: buildLeadHtml(payload),
    attachments: payload.attachments?.map((file) => ({
      filename: file.filename,
      content: file.content,
      contentType: file.contentType,
    })),
  });

  return "gmail" as const;
}

async function sendWithResend(payload: LeadMailPayload, toOverride?: string) {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) return null;

  const to =
    toOverride?.trim() ||
    process.env.QUOTE_TO_EMAIL?.trim() ||
    "info@altitudedoors.com";
  const from =
    process.env.QUOTE_FROM_EMAIL?.trim() ||
    "Altitude Doors <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: subjectForLead(payload),
      text: buildLeadText(payload),
      html: buildLeadHtml(payload),
      attachments: payload.attachments?.map((file) => ({
        filename: file.filename,
        content: file.content.toString("base64"),
        content_type: file.contentType,
      })),
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Resend error: ${detail}`);
  }

  return "resend" as const;
}

export async function sendLeadEmail(
  payload: LeadMailPayload,
  options?: { to?: string },
) {
  const gmail = await sendWithGmail(payload, options?.to);
  if (gmail) return gmail;

  const resend = await sendWithResend(payload, options?.to);
  if (resend) return resend;

  return null;
}

/** @deprecated use sendLeadEmail */
export async function sendQuoteEmail(
  payload: Omit<LeadMailPayload, "source" | "sourceLabel" | "company"> & {
    source?: LeadSource;
    sourceLabel?: string;
    company?: string;
  },
) {
  return sendLeadEmail({
    source: payload.source ?? "quote",
    sourceLabel: payload.sourceLabel ?? "Quote form",
    company: payload.company ?? "",
    ...payload,
  });
}

export function hasMailProvider() {
  return Boolean(
    (process.env.GMAIL_USER?.trim() &&
      process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "")) ||
      process.env.RESEND_API_KEY?.trim(),
  );
}
