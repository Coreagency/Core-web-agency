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
      <section className="container py-12">
        <h1 className="text-4xl font-semibold">{t("title")}</h1>
        <p className="mt-3 text-muted-foreground">{t("description")}</p>
      </section>
      <PricingSection />
      <CtaSection locale={locale} />
    </SiteShell>
  );
}
