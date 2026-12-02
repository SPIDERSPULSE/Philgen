"use client";

import { BackToTop } from "@/components/marketing/back-to-top";
import { CookieConsentBanner } from "@/components/marketing/cookie-consent-banner";
import { ExitIntentPopup } from "@/components/marketing/exit-intent-popup";
import { LiveChatFloat } from "@/components/marketing/live-chat-float";
import { QuoteFloat } from "@/components/marketing/quote-float";
import { SkipToContent } from "@/components/marketing/skip-to-content";
import { WelcomeOverlay } from "@/components/marketing/welcome-overlay";
import { WhatsAppFloat } from "@/components/marketing/whatsapp-float";

/**
 * Float stack: back-to-top above WhatsApp on every breakpoint.
 * Live chat sits beside WhatsApp on desktop only.
 */
export function MarketingChrome() {
  return (
    <>
      <SkipToContent />
      <QuoteFloat />
      <div className="philgen-float-stack" aria-label="Quick actions">
        <BackToTop />
        <div className="philgen-float-row">
          <WhatsAppFloat />
          <div className="d-none d-lg-flex">
            <LiveChatFloat />
          </div>
        </div>
      </div>
      <CookieConsentBanner />
      <ExitIntentPopup />
      <WelcomeOverlay />
    </>
  );
}
