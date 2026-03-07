import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ChevronRight } from "lucide-react";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/MarketingSections";
import { getCaseStudies } from "@/lib/data";
import { cn } from "@/lib/utils";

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
  const tPage = await getTranslations("caseStudiesPage");
  const items = await getCaseStudies({ publishedOnly: true });

  return (
    <SiteShell locale={locale}>
      {/* Hero */}
      <section className="container pb-6 pt-16 md:pb-8 md:pt-20">
        <div className="max-w-2xl">
          <h1 className="text-display font-bold tracking-tight">{tPage("title")}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{tPage("description")}</p>
        </div>
      </section>

      {/* Case study cards */}
      <section className="container pb-16 md:pb-20">
        {items.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border-2 border-dashed border-border bg-muted/30 px-8 py-16 text-center">
            <p className="text-base leading-relaxed text-muted-foreground">{tPage("empty")}</p>
            <Button asChild variant="outline" size="lg" className="mt-6 rounded-xl font-semibold">
              <Link href={`/${locale}/contact`}>{t("common.bookCall")}</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <Card
                key={item.id}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-2xl border-2 shadow-lg transition-all duration-300 hover:shadow-xl",
                  "ring-2 ring-primary/10 hover:ring-primary/20 animate-fade-in"
                )}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <CardHeader className="flex-1">
                  <CardTitle className="text-lg font-semibold tracking-tight text-foreground">{item.title}</CardTitle>
                  <CardDescription className="mt-2 line-clamp-3 text-sm leading-relaxed">{item.summary}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="-ml-2 text-primary hover:bg-primary/10 hover:text-primary"
                  >
                    <Link href={`/${locale}/case-studies/${item.slug}`} className="inline-flex items-center gap-1.5 font-medium">
                      {t("common.readMore")}
                      <ChevronRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <CtaSection locale={locale} />
    </SiteShell>
  );
}
