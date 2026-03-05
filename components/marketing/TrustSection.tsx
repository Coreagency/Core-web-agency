"use client";

import { useTranslations } from "next-intl";
import { Section } from "@/components/marketing/Section";

const LOGO_PLACEHOLDERS = 5;

export function TrustSection() {
  const t = useTranslations("trustSection");

  return (
    <Section variant="plain">
      <h2 className="text-start text-section-title font-bold">{t("trustedBy")}</h2>
      <p className="mt-2 text-muted-foreground">{t("businessesWeWorkedWith")}</p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:justify-start">
        {Array.from({ length: LOGO_PLACEHOLDERS }, (_, i) => (
          <div
            key={i}
            className="flex h-14 w-32 shrink-0 items-center justify-center rounded-xl border border-border bg-card shadow-sm"
            aria-hidden
          >
            <span className="text-xs text-muted-foreground">Logo</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
