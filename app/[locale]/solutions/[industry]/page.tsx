import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { SiteShell } from "@/components/site/SiteShell";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { locales } from "@/i18n/routing";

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
      <article className="container py-16 md:py-24">
        <p className="text-sm font-medium text-muted-foreground">
          {t(`${key}.description`)}
        </p>
        <h1 className="mt-4 text-start text-section-title font-bold">
          {t(`${key}.title`)}
        </h1>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="text-start">
            <h2 className="text-subsection font-semibold">
              {t("problemLabel")}
            </h2>
            <p className="mt-2 max-w-read leading-relaxed text-muted-foreground">
              {t(`${key}.problem`)}
            </p>
          </div>
          <div className="text-start">
            <h2 className="text-subsection font-semibold">
              {t("solutionLabel")}
            </h2>
            <p className="mt-2 max-w-read leading-relaxed text-muted-foreground">
              {t(`${key}.solution`)}
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href={`/${locale}/contact`} className="inline-flex items-center gap-1">
              {t(`${key}.cta`)}
              <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={`/${locale}/book`}>{tCommon("bookCall")}</Link>
          </Button>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          <Link href={`/${locale}`} className="inline-flex items-center gap-1 hover:text-foreground">
            <span className="rtl:rotate-180">←</span> {tCommon("brand")}
          </Link>
        </p>
      </article>
    </SiteShell>
  );
}
