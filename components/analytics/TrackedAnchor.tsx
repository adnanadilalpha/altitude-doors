"use client";

import type { ComponentPropsWithoutRef } from "react";
import { trackCtaClick } from "@/lib/analytics";

type TrackedAnchorProps = ComponentPropsWithoutRef<"a"> & {
  ctaId: string;
  ctaText?: string;
};

/** Outbound / tel / mailto links that should fire a `cta_click` event. */
export function TrackedAnchor({
  ctaId,
  ctaText,
  href,
  onClick,
  children,
  ...props
}: TrackedAnchorProps) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        trackCtaClick({
          ctaId,
          ctaText,
          destination: typeof href === "string" ? href : undefined,
        });
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
