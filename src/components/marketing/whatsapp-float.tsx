"use client";

import { whatsappHref } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/site";

export function WhatsAppFloat() {
  const href = whatsappHref(
    `Hi ${siteConfig.name}, I would like to enquire about a construction project.`,
  );

  return (
    <a
      href={href}
      className="philgen-whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="WhatsApp"
    >
      <i className="fab fa-whatsapp" aria-hidden />
    </a>
  );
}