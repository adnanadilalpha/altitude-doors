"use client";

import { useEffect } from "react";
import { googleAdsPhoneConversionSendTo } from "@/lib/analytics-config";
import { site } from "@/content/site";

/**
 * Google Ads website-call conversion config.
 * Must run after the AW- gtag loads; enables tracking calls to the published number.
 */
export function GoogleAdsPhoneConversion() {
  const sendTo = googleAdsPhoneConversionSendTo();

  useEffect(() => {
    if (!sendTo) return;

    let attempts = 0;
    const maxAttempts = 40;

    const apply = () => {
      const gtag = window.gtag;
      if (typeof gtag !== "function") {
        attempts += 1;
        if (attempts < maxAttempts) {
          window.setTimeout(apply, 250);
        }
        return;
      }

      gtag("config", sendTo, {
        phone_conversion_number: site.phone,
      });
    };

    apply();
  }, [sendTo]);

  return null;
}
