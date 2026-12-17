"use server";

import { headers } from "next/headers";

export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  service: string;
  scope: string;
  location: string;
  message: string;
  page: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  /** Honeypot: real people never see this field. */
  website: string;
  /** When the form was opened, in ms — a bot fills it out far too fast. */
  openedAt: number;
};

export type EnquiryResult = { ok: true } | { ok: false; error: "invalid" | "busy" | "failed" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

/** Per-instance throttle. Serverless instances are short-lived, so this only
 *  blunts bursts; a durable store would be needed for a hard limit. */
const recent = new Map<string, number[]>();

function tooMany(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 500) {
    for (const [k, v] of recent) if (v.every((t) => now - t > WINDOW_MS)) recent.delete(k);
  }
  return hits.length > MAX_PER_WINDOW;
}

export async function sendEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const phone = input.phone?.trim() ?? "";

  // Bots fill the hidden field, or submit within a second of loading the page.
  if (input.website?.trim()) return { ok: true };
  if (Date.now() - (input.openedAt || 0) < 2500) return { ok: true };

  if (name.length < 2 || name.length > 120) return { ok: false, error: "invalid" };
  if (!EMAIL.test(email) || email.length > 180) return { ok: false, error: "invalid" };
  if (phone && !/^[+\d][\d\s()-]{5,24}$/.test(phone)) return { ok: false, error: "invalid" };
  if ((input.message?.length ?? 0) > 4000) return { ok: false, error: "invalid" };

  const head = await headers();
  const ip = head.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return { ok: false, error: "busy" };

  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM;
  const key = process.env.RESEND_API_KEY;

  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    `Interested in: ${input.service}`,
    `Scope: ${input.scope}`,
    input.location && `Project location: ${input.location}`,
    "",
    input.message || "(no message)",
    "",
    `Page: ${input.page}`,
    input.referrer && `Referrer: ${input.referrer}`,
    input.utmSource && `utm_source: ${input.utmSource}`,
    input.utmMedium && `utm_medium: ${input.utmMedium}`,
    input.utmCampaign && `utm_campaign: ${input.utmCampaign}`,
  ]
    .filter(Boolean)
    .join("\n");

  // No mail provider configured: nothing is delivered, so say so rather than
  // showing a thank-you the studio would never see. Set RESEND_API_KEY,
  // ENQUIRY_TO and ENQUIRY_FROM to turn delivery on.
  if (!key || !to || !from) {
    console.warn("[enquiry] mail provider not configured — message not delivered\n" + body);
    return { ok: false, error: "failed" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New enquiry — ${name} (${input.service})`,
        text: body,
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { ok: true };
  } catch {
    return { ok: false, error: "failed" };
  }
}

export type QuickEnquiryInput = {
  name: string;
  phone: string;
  property: string;
  service: string;
  location: string;
  page: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  /** Honeypot: real people never see this field. */
  website: string;
  /** When the dialog was opened, in ms. */
  openedAt: number;
};

/** The three-step "Enquire us" dialog. Same delivery path as the contact form. */
export async function sendQuickEnquiry(input: QuickEnquiryInput): Promise<EnquiryResult> {
  const name = input.name?.trim() ?? "";
  const phone = input.phone?.trim() ?? "";

  if (input.website?.trim()) return { ok: true };
  if (Date.now() - (input.openedAt || 0) < 2500) return { ok: true };

  if (name.length < 2 || name.length > 120) return { ok: false, error: "invalid" };
  if (phone.replace(/\D/g, "").length < 10 || phone.length > 20) {
    return { ok: false, error: "invalid" };
  }

  const head = await headers();
  const ip = head.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return { ok: false, error: "busy" };

  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM;
  const key = process.env.RESEND_API_KEY;

  const body = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    input.property && `Property: ${input.property}`,
    input.service && `Needs: ${input.service}`,
    input.location && `Location: ${input.location}`,
    "",
    `Page: ${input.page}`,
    input.referrer && `Referrer: ${input.referrer}`,
    input.utmSource && `utm_source: ${input.utmSource}`,
    input.utmMedium && `utm_medium: ${input.utmMedium}`,
    input.utmCampaign && `utm_campaign: ${input.utmCampaign}`,
  ]
    .filter(Boolean)
    .join("\n");

  if (!key || !to || !from) {
    console.warn("[enquiry] mail provider not configured — message not delivered\n" + body);
    return { ok: false, error: "failed" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Quick enquiry — ${name}`,
        text: body,
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { ok: true };
  } catch {
    return { ok: false, error: "failed" };
  }
}
