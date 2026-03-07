"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { TrackedLink } from "@/components/site/TrackedLink";
import { Section } from "@/components/marketing/Section";
import { Stat } from "@/components/marketing/Stat";

function HeroMockup({ fallbackLabel, fallbackSublabel }: { fallbackLabel: string; fallbackSublabel: string }) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className="flex aspect-[4/3] w-full max-h-[240px] sm:max-h-[300px] lg:max-h-[420px] lg:aspect-[16/10] items-center justify-center rounded-xl border border-border bg-muted/50">
        <div className="text-center text-muted-foreground">
          <p className="text-sm font-medium">{fallbackLabel}</p>
          <p className="mt-1 text-xs">{fallbackSublabel}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="relative aspect-[4/3] w-full max-h-[240px] sm:max-h-[320px] lg:max-h-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:aspect-[16/10]">
      <Image
        src="/hero-mockup.png"
        alt=""
        fill
        className="object-cover object-top"
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority
        onError={() => setError(true)}
      />
    </div>
  );
}

export function HeroSection({ locale }: { locale: string }) {
  const t = useTranslations("hero");
  const tTrust = useTranslations("trustSection");

  const stats = [
    { value: tTrust("metric1Value"), label: tTrust("metric1Label") },
    { value: tTrust("metric2Value"), label: tTrust("metric2Label") },
    { value: tTrust("metric3Value"), label: tTrust("metric3Label") },
  ];

  return (
    <Section variant="tint" className="!py-12 sm:!py-16 md:!py-20 lg:!py-24">
      <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
        <div className="order-1 max-w-xl text-start">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            {t("badge")}
          </span>
          <h1 className="mt-4 sm:mt-6 text-display font-extrabold">{t("title")}</h1>
          <p className="mt-4 sm:mt-6 max-w-read text-base sm:text-lead leading-relaxed text-muted-foreground">
            {t("description")}
          </p>
          <div className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-4">
            <Button asChild size="lg" className="rounded-xl font-semibold focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-base">
              <TrackedLink
                href={`/${locale}/demo`}
                locale={locale}
                eventName="cta_contact_click"
              >
                {t("primaryCta")}
              </TrackedLink>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl font-semibold focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-base">
              <TrackedLink
                href={`/${locale}/case-studies`}
                locale={locale}
                eventName="cta_case_studies_click"
              >
                {t("secondaryCta")}
              </TrackedLink>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {t("trustLine")}
          </p>
          <div className="mt-8 sm:mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-4 sm:gap-x-10">
            {stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>
        <div className="order-2">
          <HeroMockup fallbackLabel={t("mockupLabel")} fallbackSublabel={t("mockupSublabel")} />
        </div>
      </div>
    </Section>
  );
}
