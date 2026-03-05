"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

export function SkipToContent() {
  const t = useTranslations("footer");
  return (
    <Link
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground focus:outline-none"
    >
      {t("skipToContent")}
    </Link>
  );
}
