import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { SiteShell } from "@/components/site/SiteShell";
import { PricingSection, CtaSection } from "@/components/site/MarketingSections";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricingPage" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
    twitter: { title: t("title"), description: t("description") }
  };
}

export default async function PricingPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("pricingPage");

  return (
    <SiteShell locale={locale}>
      <section className="container pb-4 pt-16 md:pb-6 md:pt-20">
        <div className="max-w-2xl">
          <h1 className="text-display font-bold tracking-tight">{t("title")}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t("description")}</p>
        </div>
      </section>
      <PricingSection locale={locale} variant="page" />
      <CtaSection locale={locale} />
    </SiteShell>
  );
}
