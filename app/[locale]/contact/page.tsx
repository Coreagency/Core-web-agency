import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { CheckCircle2, MessageSquare, Calendar } from "lucide-react";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/ContactForm";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
    twitter: { title: t("title"), description: t("description") }
  };
}

export default async function ContactPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("contactPage");

  return (
    <SiteShell locale={locale}>
      {/* Hero */}
      <section className="container pb-6 pt-16 md:pb-8 md:pt-20">
        <div className="max-w-2xl">
          <h1 className="text-display font-bold tracking-tight">{t("title")}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t("description")}</p>
          <p className="mt-2 flex items-center gap-2 text-sm font-medium text-primary">
            <MessageSquare className="size-4 shrink-0" aria-hidden />
            {t("replyExpectation")}
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="container pb-20 md:pb-24 lg:pb-section-lg">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_320px]">
          {/* Form card */}
          <Card
            className={cn(
              "animate-fade-in overflow-hidden rounded-2xl border-2 shadow-lg transition-all duration-300 hover:shadow-xl",
              "ring-2 ring-primary/10 hover:ring-primary/20"
            )}
          >
            <CardHeader className="space-y-1">
              <CardTitle className="text-section-title font-bold tracking-tight text-foreground">{t("title")}</CardTitle>
              <CardDescription className="mt-2 max-w-read text-base leading-relaxed text-muted-foreground">
                {t("description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <ContactForm />
              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-6">
                <Calendar className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <p className="text-sm text-muted-foreground">{t("preferBook")}</p>
                <Link
                  href={`/${locale}/book`}
                  className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  {t("bookLink")}
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Trust sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="animate-fade-in rounded-2xl border-2 shadow-md [animation-delay:100ms]">
              <CardHeader>
                <CardTitle className="text-subsection font-semibold text-foreground">{t("trustTitle")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {(["1", "2", "3"] as const).map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <p className="text-sm leading-relaxed text-muted-foreground">{t(`trust${item}`)}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
