"use client";

import { useState } from "react";
import { BackToTop } from "@/components/marketing/back-to-top";
import { BerylChat } from "@/components/marketing/beryl-chat";
import { CookieConsentBanner } from "@/components/marketing/cookie-consent-banner";
import { ExitIntentPopup } from "@/components/marketing/exit-intent-popup";
import { IntentNudge } from "@/components/marketing/intent-nudge";
import { LiveChatFloat } from "@/components/marketing/live-chat-float";
import { SiteAnalytics } from "@/components/marketing/site-analytics";
import { SkipToContent } from "@/components/marketing/skip-to-content";
import { WelcomeOverlay } from "@/components/marketing/welcome-overlay";

/** Call and back-to-top stay on the right. Beryl and WhatsApp share the left widget. */
export function MarketingChrome() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <SkipToContent />
      <div className="philgen-float-stack" aria-label="Quick actions">
        {chatOpen ? null : (
          <>
            <BackToTop />
            <LiveChatFloat />
          </>
        )}
      </div>
      <div
        className={`philgen-float-stack-left${chatOpen ? " is-chatting" : ""}`}
        aria-label="Chat"
      >
        <BerylChat open={chatOpen} onOpenChange={setChatOpen} />
      </div>
      <CookieConsentBanner />
      <ExitIntentPopup />
      <IntentNudge />
      <WelcomeOverlay />
      <SiteAnalytics />
    </>
  );
}
