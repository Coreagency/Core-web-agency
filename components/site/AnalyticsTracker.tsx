"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";

import { trackEvent } from "@/lib/analytics";

export function AnalyticsTracker() {
  const pathname = usePathname();
  const locale = useLocale();

  useEffect(() => {
    trackEvent({
      eventName: "page_view",
      locale,
      path: pathname
    });
  }, [locale, pathname]);

  return null;
}
