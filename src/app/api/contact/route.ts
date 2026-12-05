import { company } from "@/lib/content";
import { inquirySubject, inquiryText, toInquiry, validateInquiry, type Inquiry } from "@/lib/inquiry";

/**
 * Receives project inquiries and delivers them by email through Resend
 * (https://resend.com) using its REST API — no extra dependency.
 *
 * Environment variables (set in .env.local or your hosting provider):
 *   RESEND_API_KEY      optional — Resend API key; without it the form sends through
 *                       FormSubmit from the browser (see ContactForm)
 *   CONTACT_TO_EMAIL    optional — inbox that receives inquiries (default: company email)
 *   CONTACT_FROM_EMAIL  optional — sender, e.g. "Auvrion Website <hello@your-domain.com>"
 *                       (default: Resend's test sender, which can only deliver to the
 *                       email address the Resend account was created with)
 *
 * Responses: 200 sent · 400 invalid input · 429 too many requests ·
 *            503 email not configured · 502 email provider error.
 * The form falls back to the visitor's email app on 503/502.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Best-effort, per-instance rate limit to slow down abuse. */
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function inquiryHtml(f: Inquiry) {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#667587;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0;color:#0b1e33">${escapeHtml(value)}</td></tr>`;
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#0b1e33">
  <h2 style="margin:0 0 16px;font-size:18px">New project inquiry</h2>
  <table style="border-collapse:collapse">
    ${row("Name", f.name.trim())}
    ${row("Email", f.email.trim())}
    ${row("Company", f.company.trim())}
    ${row("Project type", f.projectType)}
    ${row("Budget", f.budget || "Not specified")}
  </table>
  <h3 style="margin:24px 0 8px;font-size:15px">Project details</h3>
  <p style="margin:0;white-space:pre-wrap">${escapeHtml(f.details.trim())}</p>
  <p style="margin:24px 0 0;font-size:12px;color:#667587">Sent from the contact form on the ${company.name} website. Reply to this email to answer the sender directly.</p>
</div>`;
}

export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  const website = (data as Record<string, unknown> | null)?.website;
  if (typeof website === "string" && website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const inquiry = toInquiry(data);
  const errors = validateInquiry(inquiry);
  if (Object.keys(errors).length) {
    return Response.json({ error: "Please check the highlighted fields.", errors }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { error: "Too many inquiries from this connection. Please try again later or email us directly." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // The form then delivers through FormSubmit from the visitor's browser.
    return Response.json({ error: "Email delivery is not configured.", code: "not_configured" }, { status: 503 });
  }

  const to = process.env.CONTACT_TO_EMAIL || company.email;
  const from = process.env.CONTACT_FROM_EMAIL || `${company.name} Website <onboarding@resend.dev>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: inquiry.email.trim(),
        subject: inquirySubject(inquiry),
        text: inquiryText(inquiry),
        html: inquiryHtml(inquiry),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(`[contact] Resend responded ${res.status}: ${detail.slice(0, 500)}`);
      return Response.json({ error: "We could not send your inquiry.", code: "provider_error" }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] Email request failed:", err);
    return Response.json({ error: "We could not send your inquiry.", code: "provider_error" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
