import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCaseStudyBySlug } from "@/lib/data";

export const revalidate = 60;

export default async function CaseStudyDetailPage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = await getTranslations();
  const item = await getCaseStudyBySlug(slug, { publishedOnly: true });
  if (!item) notFound();

  return (
    <SiteShell locale={locale}>
      <section className="container py-12">
        <h1 className="text-4xl font-semibold">{item.title}</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">{item.summary}</p>
      </section>
      <section className="container pb-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{t("caseStudyDetail.challengeTitle")}</CardTitle>
                <CardDescription>{item.challenge || item.summary}</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("caseStudyDetail.approachTitle")}</CardTitle>
                <CardDescription>{item.approach || item.summary}</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("caseStudyDetail.outcomeTitle")}</CardTitle>
                <CardDescription>{item.outcome || item.summary}</CardDescription>
              </CardHeader>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>{t("caseStudyDetail.metricsTitle")}</CardTitle>
              <CardDescription>{t("caseStudyDetail.metricsDescription")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(item.metrics_json ?? {}).map(([key, value]) => (
                <div key={key} className="rounded-md border bg-muted/20 p-3">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">{key.replaceAll("_", " ")}</p>
                  <p className="mt-1 text-lg font-semibold">{String(value)}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </SiteShell>
  );
}
