"use client";

import { sendGAEvent, sendGTMEvent } from "@next/third-parties/google";
import {
  GOOGLE_ADS_CONVERSIONS,
  GOOGLE_ADS_ID,
  GTM_ID,
  type GoogleAdsConversionAction,
} from "@/lib/analytics-config";

/**
 * GTM / GA4 / Google Ads helpers.
 *
 * GTM UI (once):
 * 1. GA4 Configuration → All Pages
 * 2. GA4 Event `page_view` → Custom Event `page_view`
 *    (disable Enhanced Measurement history page_view to avoid doubles)
 * 3. GA4 Event `generate_lead` → Custom Event `generate_lead` → key event
 *
 * Google Ads conversions also fire from code via gtag `conversion` when
 * NEXT_PUBLIC_GOOGLE_ADS_* labels are set (quote / contact / book_call).
 */

export { GTM_ID, GOOGLE_ADS_ID };

export function isAnalyticsEnabled() {
  return Boolean(GTM_ID || GOOGLE_ADS_ID);
}

export type LeadType = "quote" | "contact";

type LeadParams = {
  leadType: LeadType;
  formId: string;
  audience?: string;
  projectType?: string;
};

function adsSendTo(action: GoogleAdsConversionAction): string | null {
  const label = GOOGLE_ADS_CONVERSIONS[action];
  if (!GOOGLE_ADS_ID || !label) return null;
  return `${GOOGLE_ADS_ID}/${label}`;
}

/** Fire a Google Ads conversion (gtag + dataLayer for GTM). */
export function trackGoogleAdsConversion(
  action: GoogleAdsConversionAction,
  options?: { value?: number; currency?: string },
) {
  const sendTo = adsSendTo(action);
  if (!sendTo) return;

  const value = options?.value;
  const currency = options?.currency ?? (value != null ? "USD" : undefined);
  const conversionPayload = {
    send_to: sendTo,
    ...(value != null ? { value, currency } : {}),
  };

  sendGTMEvent({
    event: "ads_conversion",
    conversion_action: action,
    ...conversionPayload,
  });

  if (GOOGLE_ADS_ID) {
    try {
      sendGAEvent("event", "conversion", conversionPayload);
    } catch {
      // GA script may not be ready yet; dataLayer event above still queues for GTM.
    }
  }
}

export function trackPageView(pagePath: string) {
  if (!isAnalyticsEnabled()) return;
  sendGTMEvent({
    event: "page_view",
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
}

/** GA4 lead + matching Google Ads conversion when the label is configured. */
export function trackGenerateLead(params: LeadParams) {
  if (!isAnalyticsEnabled()) return;

  sendGTMEvent({
    event: "generate_lead",
    lead_type: params.leadType,
    form_id: params.formId,
    audience: params.audience ?? undefined,
    project_type: params.projectType ?? undefined,
    currency: "USD",
  });

  trackGoogleAdsConversion(
    params.leadType,
    params.leadType === "contact" ? { value: 1, currency: "USD" } : undefined,
  );
}

export function trackCtaClick(params: {
  ctaId: string;
  ctaText?: string;
  destination?: string;
}) {
  if (!isAnalyticsEnabled()) return;

  sendGTMEvent({
    event: "cta_click",
    cta_id: params.ctaId,
    cta_text: params.ctaText,
    link_url: params.destination,
  });

  if (params.ctaId.includes("book_call")) {
    trackGoogleAdsConversion("book_call", { value: 1, currency: "USD" });
  }
}
