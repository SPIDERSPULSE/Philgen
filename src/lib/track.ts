"use client";

import { CAMPAIGN_COOKIE, campaignFromQuery } from "@/lib/campaign";

type Tagged = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; callMethod?: (...args: unknown[]) => void };
};

const GA = process.env.NEXT_PUBLIC_GA_ID?.trim();
const ADS = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
const ADS_LEAD = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL?.trim();
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

export const CONSENT_KEY = "philgen_cookie_consent";
export type Consent = "accepted" | "rejected";

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

let started = false;

/** Loads analytics and ad tags. Call only after the visitor accepted cookies. */
export function startTracking(landingQuery: string) {
  if (started) return;
  started = true;

  const campaign = campaignFromQuery(landingQuery);
  if (campaign) {
    document.cookie = `${CAMPAIGN_COOKIE}=${encodeURIComponent(campaign)}; path=/; max-age=2592000; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
  }

  const w = window as Tagged;
  if (GA || ADS) {
    w.dataLayer = w.dataLayer ?? [];
    w.gtag = function gtag() {
      // Google's tag reads the arguments object itself, not an array.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    if (GA) w.gtag("config", GA);
    if (ADS) w.gtag("config", ADS);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA || ADS}`);
  }
  if (PIXEL) {
    const fbq: NonNullable<Tagged["fbq"]> = (...args) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    };
    fbq.queue = [];
    Object.assign(fbq, { push: fbq, loaded: true, version: "2.0" });
    w.fbq = fbq;
    Object.assign(w, { _fbq: fbq });
    fbq("init", PIXEL);
    fbq("track", "PageView");
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }
}

/** An enquiry or booking reached the team. Does nothing without consent. */
export function trackLead(source: string) {
  const w = window as Tagged;
  w.gtag?.("event", "generate_lead", { lead_source: source });
  if (ADS && ADS_LEAD) w.gtag?.("event", "conversion", { send_to: `${ADS}/${ADS_LEAD}` });
  w.fbq?.("track", "Lead", { content_name: source });
}

/** A tap on a phone, WhatsApp or email link. */
export function trackContact(method: string) {
  const w = window as Tagged;
  w.gtag?.("event", "contact", { method });
  w.fbq?.("track", "Contact", { content_name: method });
}
