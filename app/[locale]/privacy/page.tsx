import { getTranslations } from "next-intl/server";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function PrivacyPage({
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
            <CardTitle>{t("privacyTitle")}</CardTitle>
            <CardDescription>{t("privacyIntro")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>{t("privacyBody1")}</p>
            <p>{t("privacyBody2")}</p>
            <p>{t("privacyBody3")}</p>
          </CardContent>
        </Card>
      </section>
    </SiteShell>
  );
}
