"use client";

import { BackToTop } from "@/components/marketing/back-to-top";
import { CookieConsentBanner } from "@/components/marketing/cookie-consent-banner";
import { ExitIntentPopup } from "@/components/marketing/exit-intent-popup";
import { LiveChatFloat } from "@/components/marketing/live-chat-float";
import { SkipToContent } from "@/components/marketing/skip-to-content";
import { WelcomeOverlay } from "@/components/marketing/welcome-overlay";
import { WhatsAppFloat } from "@/components/marketing/whatsapp-float";

/** Quick actions: back-to-top, call, and WhatsApp. Quote lives in the fixed header. */
export function MarketingChrome() {
  return (
    <>
      <SkipToContent />
      <div className="philgen-float-stack" aria-label="Quick actions">
        <BackToTop />
        <LiveChatFloat />
        <WhatsAppFloat />
      </div>
      <CookieConsentBanner />
      <ExitIntentPopup />
      <WelcomeOverlay />
    </>
  );
}
