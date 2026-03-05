import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCaseStudies } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "caseStudiesPage" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
    twitter: { title: t("title"), description: t("description") }
  };
}

export default async function CaseStudiesPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations();
  const items = await getCaseStudies({ publishedOnly: true });

  return (
    <SiteShell locale={locale}>
      <section className="container py-12">
        <h1 className="text-4xl font-semibold">{t("caseStudiesPage.title")}</h1>
        <p className="mt-3 text-muted-foreground">{t("caseStudiesPage.description")}</p>
      </section>
      <section className="container pb-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.summary}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link className="text-sm font-medium text-primary" href={`/${locale}/case-studies/${item.slug}`}>
                  {t("common.readMore")}
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
