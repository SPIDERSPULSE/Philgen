"use client";

import { useState } from "react";
import { BackToTop } from "@/components/marketing/back-to-top";
import { BerylChat } from "@/components/marketing/beryl-chat";
import { CookieConsentBanner } from "@/components/marketing/cookie-consent-banner";
import { ExitIntentPopup } from "@/components/marketing/exit-intent-popup";
import { LiveChatFloat } from "@/components/marketing/live-chat-float";
import { SkipToContent } from "@/components/marketing/skip-to-content";
import { WelcomeOverlay } from "@/components/marketing/welcome-overlay";
import { WhatsAppFloat } from "@/components/marketing/whatsapp-float";

/** Quick actions: back-to-top, call, WhatsApp, and Beryl. Quote lives in the fixed header. */
export function MarketingChrome() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <SkipToContent />
      <div
        className={`philgen-float-stack${chatOpen ? " is-chatting" : ""}`}
        aria-label="Quick actions"
      >
        {chatOpen ? null : (
          <>
            <BackToTop />
            <LiveChatFloat />
            <WhatsAppFloat />
          </>
        )}
        <BerylChat open={chatOpen} onOpenChange={setChatOpen} />
      </div>
      <CookieConsentBanner />
      <ExitIntentPopup />
      <WelcomeOverlay />
    </>
  );
}
