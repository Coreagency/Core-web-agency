"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { TrackedLink } from "@/components/site/TrackedLink";

export function Hero({ locale }: { locale: string }) {
  const t = useTranslations("hero");

  return (
    <section className="container py-20 md:py-24 lg:py-section-lg">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 lg:items-center">
        <div className="max-w-xl text-start">
          <h1 className="text-display font-extrabold">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-read text-lead leading-relaxed text-muted-foreground">
            {t("description")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <TrackedLink href={`/${locale}/contact`} locale={locale} eventName="cta_contact_click">
                {t("primaryCta")}
              </TrackedLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <TrackedLink href={`/${locale}/case-studies`} locale={locale} eventName="cta_case_studies_click">
                {t("secondaryCta")}
              </TrackedLink>
            </Button>
          </div>
          <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
            {t("trustLine")}
          </p>
        </div>
        <div className="relative overflow-hidden rounded border border-border bg-card aspect-[4/3] max-h-[420px] lg:aspect-[16/10]">
          <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
            <div className="text-center text-muted-foreground">
              <p className="text-sm font-medium">{t("mockupLabel")}</p>
              <p className="mt-1 text-xs">{t("mockupSublabel")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
