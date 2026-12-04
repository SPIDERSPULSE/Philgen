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
 * Left: live chat above Get a Quote.
 * Right: back-to-top above WhatsApp.
 */
export function MarketingChrome() {
  return (
    <>
      <SkipToContent />
      <div className="philgen-float-stack-left" aria-label="Sales actions">
        <LiveChatFloat />
        <QuoteFloat />
      </div>
      <div className="philgen-float-stack" aria-label="Quick actions">
        <BackToTop />
        <WhatsAppFloat />
      </div>
      <CookieConsentBanner />
      <ExitIntentPopup />
      <WelcomeOverlay />
    </>
  );
}
