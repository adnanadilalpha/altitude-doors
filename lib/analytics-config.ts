/** Server-safe analytics config (no client-only imports). */

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "";

/** Google Ads account / tag ID, e.g. AW-18595597791 */
export const GOOGLE_ADS_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || "";

/**
 * Conversion labels only (the part after AW-…/).
 * From Ads: Goals → Conversions → [action] → Tag setup → Event snippet → send_to.
 */
export const GOOGLE_ADS_CONVERSIONS = {
  quote: process.env.NEXT_PUBLIC_GOOGLE_ADS_QUOTE_LABEL?.trim() || "",
  contact: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL?.trim() || "",
  book_call: process.env.NEXT_PUBLIC_GOOGLE_ADS_BOOK_CALL_LABEL?.trim() || "",
  /** Website call conversion — used with gtag phone_conversion_number config */
  phone: process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL?.trim() || "",
} as const;

export type GoogleAdsConversionAction = keyof typeof GOOGLE_ADS_CONVERSIONS;

export function googleAdsPhoneConversionSendTo(): string | null {
  const label = GOOGLE_ADS_CONVERSIONS.phone;
  if (!GOOGLE_ADS_ID || !label) return null;
  return `${GOOGLE_ADS_ID}/${label}`;
}
