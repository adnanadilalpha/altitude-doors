import { Suspense } from "react";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import {
  GOOGLE_ADS_CONVERSIONS,
  GOOGLE_ADS_ID,
  GTM_ID,
} from "@/lib/analytics-config";
import { GoogleAdsPhoneConversion } from "./GoogleAdsPhoneConversion";
import { GtmPageViews } from "./GtmPageViews";

/**
 * Loads GTM + Google Ads (gtag) once for the whole app.
 * Place scripts as a direct child of <html> (Next.js third-parties pattern).
 */
export function AnalyticsScripts() {
  return (
    <>
      {GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}
      {GOOGLE_ADS_ID ? <GoogleAnalytics gaId={GOOGLE_ADS_ID} /> : null}
      {GOOGLE_ADS_ID && GOOGLE_ADS_CONVERSIONS.phone ? (
        <GoogleAdsPhoneConversion />
      ) : null}
    </>
  );
}

export function AnalyticsNoscript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height={0}
        width={0}
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}

export function AnalyticsPageViews() {
  if (!GTM_ID && !GOOGLE_ADS_ID) return null;
  return (
    <Suspense fallback={null}>
      <GtmPageViews />
    </Suspense>
  );
}
