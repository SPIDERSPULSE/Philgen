import { siteConfig } from "@/lib/site";

/** WhatsApp deep link; override with NEXT_PUBLIC_WHATSAPP_NUMBER (E.164, no +). */
export function whatsappHref(message?: string): string {
  const fromEnv = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const fromSocial = siteConfig.social.whatsapp.replace(/\D/g, "").replace(/^0+/, "");
  // Prefer social E.164-style digits (254...), never bare local landline digits alone
  const digits =
    fromEnv ||
    (fromSocial.startsWith("254") ? fromSocial : "") ||
    "254208009494";
  const base = `https://wa.me/${digits}`;
  if (!message?.trim()) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}