"use client";

import { useTranslations } from "next-intl";
import { Section } from "@/components/marketing/Section";

const TEAM_PLACEHOLDERS = 4;

export function TeamSection() {
  const t = useTranslations("trustSection");

  return (
    <Section variant="tint">
      <h2 className="text-start text-section-title font-bold">{t("teamLabel")}</h2>
      <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">
        {t("teamCaption")}
      </p>
      <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {Array.from({ length: TEAM_PLACEHOLDERS }, (_, i) => (
          <div
            key={i}
            className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
          >
            <div className="h-24 w-24 overflow-hidden rounded-xl border border-border bg-muted" />
            <p className="mt-3 text-sm font-medium">—</p>
            <p className="text-xs text-muted-foreground">—</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
