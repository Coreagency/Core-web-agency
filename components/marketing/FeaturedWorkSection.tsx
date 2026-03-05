"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import type { CaseStudy } from "@/lib/supabase/types";
import { Section } from "@/components/marketing/Section";

function CaseStudyCover({
  coverUrl,
  title,
  fallbackLabel,
}: {
  coverUrl: string | null;
  title: string;
  fallbackLabel: string;
}) {
  const [error, setError] = useState(false);
  const showPlaceholder = !coverUrl || error;

  if (showPlaceholder) {
    return (
      <div className="flex aspect-video w-full items-center justify-center bg-muted/50">
        <span className="text-xs text-muted-foreground">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className="aspect-video relative w-full overflow-hidden bg-muted/50">
      <Image
        src={coverUrl}
        alt=""
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
        onError={() => setError(true)}
      />
    </div>
  );
}

const MAX_WORK_ITEMS = 6;

export function FeaturedWorkSection({
  caseStudies,
  locale,
}: {
  caseStudies: CaseStudy[];
  locale: string;
}) {
  const t = useTranslations("caseStudiesPreview");
  const items = caseStudies.slice(0, MAX_WORK_ITEMS);

  if (items.length === 0) return null;

  return (
    <Section variant="tint">
      <h2 className="text-start text-section-title font-bold">{t("title")}</h2>
      <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">
        {t("subtitle")}
      </p>
      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((study) => {
          const metric =
            study.metrics_json && typeof study.metrics_json === "object"
              ? Object.entries(study.metrics_json)[0]
              : null;
          return (
            <Link
              key={study.id}
              href={`/${locale}/case-studies/${study.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-start shadow-sm transition-all hover:shadow-md hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <CaseStudyCover
                coverUrl={study.cover_url}
                title={study.title}
                fallbackLabel={t("industryLabel")}
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-subsection font-semibold">{study.title}</h3>
                <p className="mt-2 line-clamp-2 max-w-read text-sm leading-relaxed text-muted-foreground">
                  {study.summary}
                </p>
                {metric && (
                  <p className="mt-3 text-sm font-medium text-primary">
                    {metric[0]}: {String(metric[1])}
                  </p>
                )}
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {t("viewCaseStudy")}
                  <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="mt-10 text-start">
        <Link
          href={`/${locale}/case-studies`}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          {t("viewAll")}
          <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </div>
    </Section>
  );
}
