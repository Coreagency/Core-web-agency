import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CheckCircle2 } from "lucide-react";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/ContactForm";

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
      <section className="container py-20 md:py-24 lg:py-section-lg">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-section-title font-bold">{t("title")}</CardTitle>
              <CardDescription className="mt-3 max-w-read text-lead leading-relaxed">{t("description")}</CardDescription>
              <p className="mt-2 text-sm font-medium text-primary">{t("replyExpectation")}</p>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-subsection font-semibold">{t("trustTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {(["1", "2", "3"] as const).map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-muted-foreground">{t(`trust${item}`)}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </SiteShell>
  );
}
