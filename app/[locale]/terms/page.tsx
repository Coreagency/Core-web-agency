import { getTranslations } from "next-intl/server";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function TermsPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("legal");

  return (
    <SiteShell locale={locale}>
      <section className="container py-12">
        <Card className="mx-auto max-w-3xl">
          <CardHeader>
            <CardTitle>{t("termsTitle")}</CardTitle>
            <CardDescription>{t("termsIntro")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>{t("termsBody1")}</p>
            <p>{t("termsBody2")}</p>
            <p>{t("termsBody3")}</p>
          </CardContent>
        </Card>
      </section>
    </SiteShell>
  );
}
