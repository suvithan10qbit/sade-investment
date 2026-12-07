"use server";

export type ContactFormData = {
  name: string;
  email: string;
  organisation: string;
  jobTitle: string;
  phone: string;
  enquiryType: string;
  message: string;
  /** Honeypot: real visitors never see or fill this field. */
  website?: string;
};

export type ContactResult = { ok: true } | { ok: false; error: string };

const LIMITS: Record<keyof Omit<ContactFormData, "website">, number> = {
  name: 120,
  email: 200,
  organisation: 160,
  jobTitle: 120,
  phone: 40,
  enquiryType: 80,
  message: 5000,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple in-memory rate limit per server instance (best effort on serverless).
const recent = new Map<string, number[]>();
function rateLimited(key: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < windowMs);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > max;
}

function clean(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);
}

function formatEmail(d: Omit<ContactFormData, "website">) {
  return [
    "New enquiry from the SADE website",
    "",
    `Name:          ${d.name}`,
    `Email:         ${d.email}`,
    `Organisation:  ${d.organisation || "-"}`,
    `Job title:     ${d.jobTitle || "-"}`,
    `Phone:         ${d.phone || "-"}`,
    `Enquiry type:  ${d.enquiryType || "-"}`,
    "",
    "Message:",
    d.message,
    "",
    `Received: ${new Date().toISOString()}`,
  ].join("\n");
}

/**
 * Sends contact-form enquiries by email through Resend (https://resend.com).
 *
 * Required environment variables (set them in Netlify → Site configuration → Environment variables):
 *   RESEND_API_KEY      API key from Resend
 *   CONTACT_TO_EMAIL    Inbox that receives enquiries (comma-separate several)
 *   CONTACT_FROM_EMAIL  Verified sender, e.g. "SADE Website <website@yourdomain.com>"
 *
 * If they are missing in production, the form reports an error instead of
 * pretending to succeed, so no enquiry is silently lost.
 */
export async function submitContactForm(raw: ContactFormData): Promise<ContactResult> {
  // Bots fill the hidden honeypot field: accept quietly, send nothing.
  if (clean(raw.website, 200)) return { ok: true };

  const data = Object.fromEntries(
    (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).map((k) => [k, clean(raw[k], LIMITS[k])]),
  ) as Omit<ContactFormData, "website">;

  if (!data.name) return { ok: false, error: "Name is required." };
  if (!data.email || !EMAIL_RE.test(data.email)) {
    return { ok: false, error: "A valid email address is required." };
  }
  if (!data.message) return { ok: false, error: "Message is required." };

  if (rateLimited(data.email.toLowerCase())) {
    return { ok: false, error: "Too many enquiries in a short time. Please try again later." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact-form] email not configured; enquiry logged only", {
        name: data.name,
        email: data.email,
        enquiryType: data.enquiryType,
      });
      return { ok: true };
    }
    console.error("[contact-form] RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL not set");
    return {
      ok: false,
      error: "Our enquiry form is temporarily unavailable. Please try again later.",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: data.email,
        subject: `Website enquiry: ${data.enquiryType || "General"} from ${data.name}`,
        text: formatEmail(data),
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("[contact-form] Resend error", res.status, await res.text());
      return { ok: false, error: "We could not send your enquiry. Please try again shortly." };
    }
    return { ok: true };
  } catch (err) {
    console.error("[contact-form] send failed", err);
    return { ok: false, error: "We could not send your enquiry. Please try again shortly." };
  }
}
