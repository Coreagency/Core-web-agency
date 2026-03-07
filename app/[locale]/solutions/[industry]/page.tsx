import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { AlertCircle, ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/MarketingSections";
import { locales } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const INDUSTRIES = ["retail", "clinics", "real-estate", "startups", "food-beverage", "education"] as const;
const INDUSTRY_TO_KEY: Record<(typeof INDUSTRIES)[number], string> = {
  retail: "retail",
  clinics: "clinics",
  "real-estate": "realEstate",
  startups: "startups",
  "food-beverage": "foodBeverage",
  education: "education",
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    INDUSTRIES.map((industry) => ({ locale, industry }))
  );
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; industry: string }>;
}): Promise<Metadata> {
  const { locale, industry } = await params;
  if (!INDUSTRIES.includes(industry as (typeof INDUSTRIES)[number])) {
    return { title: "Solutions" };
  }
  const t = await getTranslations({ locale, namespace: "solutions" });
  const key = INDUSTRY_TO_KEY[industry as (typeof INDUSTRIES)[number]];
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description }
  };
}

export default async function SolutionIndustryPage({
  params,
}: {
  params: Promise<{ locale: string; industry: string }>;
}) {
  const { locale, industry } = await params;
  if (!INDUSTRIES.includes(industry as (typeof INDUSTRIES)[number])) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("solutions");
  const key = INDUSTRY_TO_KEY[industry as (typeof INDUSTRIES)[number]];
  const tCommon = await getTranslations("common");

  return (
    <SiteShell locale={locale}>
      {/* Hero */}
      <section className="container pb-6 pt-16 md:pb-8 md:pt-20">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="size-4 shrink-0 rtl:rotate-180" aria-hidden />
          {tCommon("brand")}
        </Link>
        <div className="mt-6 max-w-2xl">
          <h1 className="text-display font-bold tracking-tight">{t(`${key}.title`)}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {t(`${key}.description`)}
          </p>
        </div>
      </section>

      {/* Challenge & Solution cards */}
      <section className="container pb-16 md:pb-20">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <Card
            className={cn(
              "animate-fade-in overflow-hidden rounded-2xl border-2 shadow-lg transition-all duration-300 hover:shadow-xl",
              "ring-2 ring-primary/10 hover:ring-primary/20"
            )}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-subsection font-semibold text-foreground">
                <AlertCircle className="size-5 shrink-0 text-primary" aria-hidden />
                {t("problemLabel")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="max-w-read leading-relaxed text-muted-foreground">
                {t(`${key}.problem`)}
              </p>
            </CardContent>
          </Card>
          <Card
            className={cn(
              "animate-fade-in overflow-hidden rounded-2xl border-2 shadow-lg transition-all duration-300 hover:shadow-xl",
              "ring-2 ring-primary/10 hover:ring-primary/20 [animation-delay:100ms]"
            )}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-subsection font-semibold text-foreground">
                <Lightbulb className="size-5 shrink-0 text-primary" aria-hidden />
                {t("solutionLabel")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="max-w-read leading-relaxed text-muted-foreground">
                {t(`${key}.solution`)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap gap-4">
          <Button asChild size="lg" className="rounded-xl font-semibold">
            <Link href={`/${locale}/contact`} className="inline-flex items-center gap-1.5">
              {t(`${key}.cta`)}
              <ChevronRight className="size-4 shrink-0 rtl:rotate-180" aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-xl font-semibold">
            <Link href={`/${locale}/book`}>{tCommon("bookCall")}</Link>
          </Button>
        </div>
      </section>

      <CtaSection locale={locale} />
    </SiteShell>
  );
}
