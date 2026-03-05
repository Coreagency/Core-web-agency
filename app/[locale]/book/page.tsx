import { getTranslations } from "next-intl/server";

import { SiteShell } from "@/components/site/SiteShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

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
      <section className="container py-12">
        <Card className="mx-auto max-w-5xl">
          <CardHeader>
            <CardTitle>{t("title")}</CardTitle>
            <CardDescription>{t("description")}</CardDescription>
          </CardHeader>
          <CardContent>
            {calendlyUrl ? (
              <iframe
                src={calendlyUrl}
                title={t("title")}
                className="h-[760px] w-full rounded-md border"
                loading="lazy"
              />
            ) : (
              <p className="rounded-md border bg-muted/30 p-4 text-sm text-muted-foreground">{t("fallback")}</p>
            )}
          </CardContent>
        </Card>
      </section>
    </SiteShell>
  );
}
