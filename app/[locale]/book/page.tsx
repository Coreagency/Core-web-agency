import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { CalendarClock, CheckCircle2, Mail } from "lucide-react";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/MarketingSections";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "bookPage" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
    twitter: { title: t("title"), description: t("description") }
  };
}

export default async function BookPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("bookPage");
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;

  return (
    <SiteShell locale={locale}>
      {/* Hero */}
      <section className="container pb-6 pt-16 md:pb-8 md:pt-20">
        <div className="max-w-2xl">
          <h1 className="text-display font-bold tracking-tight">{t("title")}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t("description")}</p>
          <p className="mt-2 flex items-center gap-2 text-sm font-medium text-primary">
            <CalendarClock className="size-4 shrink-0" aria-hidden />
            {t("note")}
          </p>
        </div>
      </section>

      {/* Main content: 2-column on desktop */}
      <section className="container pb-16 md:pb-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_320px]">
          {/* Calendly card */}
          <Card
            className={cn(
              "animate-fade-in overflow-hidden rounded-2xl border-2 shadow-lg transition-all duration-300 hover:shadow-xl",
              "ring-2 ring-primary/10 hover:ring-primary/20"
            )}
          >
            <CardContent className="p-0">
              {calendlyUrl ? (
                <>
                  <div className="relative overflow-hidden rounded-t-2xl bg-muted/20">
                    <iframe
                      src={calendlyUrl}
                      title={t("title")}
                      className="block h-[760px] min-h-[600px] w-full rounded-t-2xl border-0"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 border-t border-border bg-muted/30 px-6 py-4">
                    <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                    <p className="text-sm text-muted-foreground">{t("preferEmail")}</p>
                    <Link
                      href={`/${locale}/contact`}
                      className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                    >
                      {t("contactLink")}
                    </Link>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center gap-6 rounded-b-2xl border-t bg-muted/30 p-12 text-center">
                  <CalendarClock className="size-12 text-muted-foreground/60" aria-hidden />
                  <p className="max-w-md text-base leading-relaxed text-muted-foreground">{t("fallback")}</p>
                  <Button asChild variant="default" size="lg" className="rounded-xl font-semibold">
                    <Link href={`/${locale}/contact`}>{t("fallbackCta")}</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Sidebar: What to expect */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="animate-fade-in rounded-2xl border-2 shadow-md [animation-delay:100ms]">
              <CardContent className="p-6">
                <h2 className="text-subsection font-semibold text-foreground">{t("expectTitle")}</h2>
                <ul className="mt-4 space-y-4">
                  {(["1", "2", "3"] as const).map((i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      <p className="text-sm leading-relaxed text-muted-foreground">{t(`expect${i}`)}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>

      <CtaSection locale={locale} />
    </SiteShell>
  );
}
