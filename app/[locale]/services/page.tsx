import { getTranslations } from "next-intl/server";
import { getServices } from "@/lib/data";
import { SiteShell } from "@/components/site/SiteShell";
import { ServicesSection } from "@/components/site/MarketingSections";

export const revalidate = 60;

export default async function ServicesPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("servicesPage");
  const services = await getServices();

  return (
    <SiteShell locale={locale}>
      <section className="container py-20 md:py-24">
        <h1 className="text-section-title font-bold">{t("title")}</h1>
        <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">{t("description")}</p>
      </section>
      <ServicesSection services={services} />
    </SiteShell>
  );
}
