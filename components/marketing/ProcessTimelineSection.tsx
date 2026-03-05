"use client";

import { useTranslations } from "next-intl";
import { Section } from "@/components/marketing/Section";

const STEPS = ["discovery", "ui", "build", "launch", "support"] as const;

export function ProcessTimelineSection() {
  const t = useTranslations("processSection");

  return (
    <Section variant="plain">
      <h2 className="text-start text-section-title font-bold">{t("title")}</h2>
      <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">
        {t("subtitle")}
      </p>
      <div className="mt-14 flex flex-col md:flex-row">
        {STEPS.map((step, idx) => (
          <div
            key={step}
            className="flex flex-1 flex-col items-start border-border py-8 text-start first:border-t-0 border-t ps-0 md:border-t-0 md:border-s md:pe-8 md:ps-8 md:first:border-s-0 md:first:ps-0"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("stepLabel", { number: idx + 1 })}
            </span>
            <h3 className="mt-2 text-subsection font-semibold">
              {t(`${step}Title`)}
            </h3>
            <p className="mt-2 max-w-read text-sm leading-relaxed text-muted-foreground">
              {t(`${step}Desc`)}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
