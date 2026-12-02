/**
 * Transactional email templates (Resend / Edge).
 * Bodies are plain HTML stubs — wire RESEND_API_KEY before production sends.
 */

export type EmailTemplateId =
  | "lead_confirmation"
  | "project_update"
  | "invoice"
  | "password_reset"
  | "review_request";

export const emailTemplates: Record<
  EmailTemplateId,
  { subject: string; html: (vars: Record<string, string>) => string }
> = {
  lead_confirmation: {
    subject: "We received your Philgen inquiry",
    html: (v) =>
      `<p>Hi ${v.name || "there"},</p><p>Thanks for contacting Philgen. We respond within 24 hours.</p>`,
  },
  project_update: {
    subject: "Project update from Philgen",
    html: (v) =>
      `<p>Update on <strong>${v.project || "your project"}</strong>:</p><p>${v.body || ""}</p>`,
  },
  invoice: {
    subject: "Invoice from Philgen Constructions",
    html: (v) =>
      `<p>Invoice <strong>${v.number || ""}</strong> for ${v.amount || ""}. View in your portal.</p>`,
  },
  password_reset: {
    subject: "Reset your Philgen password",
    html: (v) =>
      `<p>Use this link to reset your password: <a href="${v.link || "#"}">Reset password</a></p>`,
  },
  review_request: {
    subject: "How did we do? Leave a Google review",
    html: (v) =>
      `<p>Hi ${v.name || "there"}, thanks for trusting Philgen. If you are happy with the work, a short Google review helps other homeowners.</p>`,
  },
};

/** SMS channel placeholder — Africa's Talking / Twilio */
export function smsPlaceholder(_to: string, body: string): { queued: false; reason: string; body: string } {
  return {
    queued: false,
    reason: "SMS provider not configured (set AFRICASTALKING_* or TWILIO_* when ready)",
    body,
  };
}
