"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { CaseStudy } from "@/lib/supabase/types";

export function TrustAuthoritySection() {
  const t = useTranslations("trustSection");

  const metrics = [
    { value: t("metric1Value"), label: t("metric1Label") },
    { value: t("metric2Value"), label: t("metric2Label") },
    { value: t("metric3Value"), label: t("metric3Label") },
  ];

  const industries = [t("industry1"), t("industry2"), t("industry3"), t("industry4")];

  return (
    <section className="border-t border-border bg-muted/50 py-20 md:py-24 lg:py-section-lg">
      <div className="container">
        <h2 className="text-start text-section-title font-bold">{t("title")}</h2>
        <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">{t("subtitle")}</p>

        <div className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-4">
          {metrics.map((m) => (
            <div key={m.label} className="text-start">
              <span className="text-2xl font-bold text-primary md:text-3xl">{m.value}</span>
              <span className="ms-2 text-sm text-muted-foreground">{m.label}</span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          {t("industriesLabel")}: {industries.join(", ")}
        </p>

        <div className="mt-10">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-16 w-16 shrink-0 overflow-hidden rounded border border-border bg-muted"
                aria-hidden
              />
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{t("teamCaption")}</p>
        </div>
      </div>
    </section>
  );
}

const solutionBlockKeys = ["retail", "clinics", "realestate", "startups"] as const;

export function SolutionBlocksSection() {
  const t = useTranslations("solutionBlocks");

  return (
    <section className="container py-20 md:py-24 lg:py-section-lg">
      <h2 className="text-start text-section-title font-bold">{t("title")}</h2>
      <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">{t("subtitle")}</p>

      <div className="mt-10 space-y-10">
        {solutionBlockKeys.map((key) => (
          <div key={key} className="border-b border-border pb-10 last:border-b-0 last:pb-0 text-start">
            <p className="text-sm font-medium text-primary">{t(`${key}.label`)}</p>
            <h3 className="mt-2 text-subsection font-semibold">{t(`${key}.headline`)}</h3>
            <p className="mt-2 max-w-read-lg leading-relaxed text-muted-foreground">{t(`${key}.problem`)}</p>
            <p className="mt-3 text-sm font-medium">{t("solutionLabel")}</p>
            <p className="mt-1 max-w-read-lg leading-relaxed text-muted-foreground">{t(`${key}.solution`)}</p>
            <p className="mt-3 text-sm font-medium text-accent">{t("outcomeLabel")}</p>
            <p className="mt-1 max-w-read-lg leading-relaxed text-muted-foreground">{t(`${key}.outcome`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function IndustryFocusSection() {
  const t = useTranslations("industryFocus");

  const industries = [
    { key: "retail", titleKey: "retailTitle" as const, descKey: "retailDesc" as const },
    { key: "clinics", titleKey: "clinicsTitle" as const, descKey: "clinicsDesc" as const },
    { key: "realestate", titleKey: "realestateTitle" as const, descKey: "realestateDesc" as const },
    { key: "startups", titleKey: "startupsTitle" as const, descKey: "startupsDesc" as const },
  ];

  return (
    <section className="border-t border-border bg-muted/50 py-20 md:py-24 lg:py-section-lg">
      <div className="container">
        <h2 className="text-start text-section-title font-bold">{t("title")}</h2>
        <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">{t("subtitle")}</p>

        <dl className="mt-10 grid gap-6 sm:grid-cols-2">
          {industries.map(({ key, titleKey, descKey }) => (
            <div key={key} className="text-start">
              <dt className="text-subsection font-semibold">{t(titleKey)}</dt>
              <dd className="mt-1 max-w-read leading-relaxed text-sm text-muted-foreground">{t(descKey)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const processSteps = ["discovery", "architecture", "development", "launch", "support"] as const;

export function ProcessSection() {
  const t = useTranslations("processSection");

  return (
    <section className="container py-20 md:py-24 lg:py-section-lg">
      <h2 className="text-start text-section-title font-bold">{t("title")}</h2>
      <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">{t("subtitle")}</p>

      <div className="mt-14 flex flex-col md:flex-row">
        {processSteps.map((step, idx) => (
          <div
            key={step}
            className="flex flex-1 flex-col items-start border-border py-8 text-start first:border-t-0 border-t md:border-t-0 md:border-s md:px-8 md:first:border-s-0 md:first:ps-0"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("stepLabel", { number: idx + 1 })}
            </span>
            <h3 className="mt-2 text-subsection font-semibold">{t(`${step}Title`)}</h3>
            <p className="mt-2 max-w-read leading-relaxed text-sm text-muted-foreground">{t(`${step}Desc`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CaseStudiesPreviewSection({
  caseStudies,
  locale,
}: {
  caseStudies: CaseStudy[];
  locale: string;
}) {
  const t = useTranslations("caseStudiesPreview");
  const items = caseStudies.slice(0, 3);

  if (items.length === 0) return null;

  return (
    <section className="border-t border-border bg-muted/50 py-20 md:py-24 lg:py-section-lg">
      <div className="container">
        <h2 className="text-start text-section-title font-bold">{t("title")}</h2>
        <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">{t("subtitle")}</p>

        <ul className="mt-10 space-y-6">
          {items.map((study) => {
            const metric =
              study.metrics_json && typeof study.metrics_json === "object"
                ? Object.entries(study.metrics_json)[0]
                : null;
            return (
              <li key={study.id}>
                <Link
                  href={`/${locale}/case-studies/${study.slug}`}
                  className="block border-b border-border pb-6 text-start last:border-b-0 last:pb-0"
                >
                  <h3 className="text-subsection font-semibold">{study.title}</h3>
                  <p className="mt-1 line-clamp-2 max-w-read text-sm leading-relaxed text-muted-foreground">{study.summary}</p>
                  {metric && (
                    <p className="mt-2 text-sm font-medium text-accent">
                      {metric[0]}: {String(metric[1])}
                    </p>
                  )}
                  <span className="mt-2 inline-block text-sm font-medium text-primary">{t("viewCaseStudy")}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 text-start">
          <Button variant="outline" asChild>
            <Link href={`/${locale}/case-studies`}>{t("viewAll")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function AboutPreviewSection() {
  const t = useTranslations("aboutPreview");

  return (
    <section className="container py-20 md:py-24 lg:py-section-lg">
      <h2 className="text-start text-section-title font-bold">{t("title")}</h2>
      <p className="mt-6 max-w-read text-lead leading-relaxed text-muted-foreground">{t("story")}</p>
      <div className="mt-10 flex gap-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-20 w-20 shrink-0 overflow-hidden rounded border border-border bg-muted"
            aria-hidden
          />
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{t("teamCaption")}</p>
    </section>
  );
}

export function FinalCtaSection({ locale }: { locale: string }) {
  const t = useTranslations("finalCta");

  return (
    <section className="border-t border-border bg-primary py-20 md:py-24 lg:py-section-lg">
      <div className="container text-center">
        <h2 className="mx-auto max-w-read text-section-title font-bold text-primary-foreground">
          {t("title")}
        </h2>
        <p className="mx-auto mt-6 max-w-read text-lead leading-relaxed text-primary-foreground/90">
          {t("description")}
        </p>
        <div className="mt-10">
          <Button asChild size="lg" variant="secondary">
            <Link href={`/${locale}/contact`}>{t("cta")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
