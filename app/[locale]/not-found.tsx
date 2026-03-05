import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { FileQuestion } from "lucide-react";

import { SiteShell } from "@/components/site/SiteShell";
import { Button } from "@/components/ui/button";

export default async function NotFoundPage() {
  const locale = await getLocale();
  const t = await getTranslations();

  return (
    <SiteShell locale={locale}>
      <section className="container flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4 py-16">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
          <FileQuestion className="h-10 w-10 text-muted-foreground" />
        </div>
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{t("errors.notFoundTitle")}</h1>
          <p className="mt-2 text-muted-foreground">{t("errors.notFoundDescription")}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link href={`/${locale}`}>{t("errors.notFoundHome")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={`/${locale}/contact`}>{t("errors.notFoundContact")}</Link>
          </Button>
        </div>
      </section>
    </SiteShell>
  );
}
