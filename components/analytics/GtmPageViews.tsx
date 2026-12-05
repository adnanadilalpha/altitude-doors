"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { isAnalyticsEnabled, trackPageView } from "@/lib/analytics";

/**
 * Pushes a virtual page_view on App Router navigations.
 * Pair with a GTM Custom Event trigger named `page_view` (not History Change + this).
 */
export function GtmPageViews() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!isAnalyticsEnabled()) return;
    const qs = searchParams.toString();
    trackPageView(qs ? `${pathname}?${qs}` : pathname);
  }, [pathname, searchParams]);

  return null;
}
