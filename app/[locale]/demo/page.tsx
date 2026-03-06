import { SiteShell } from "@/components/site/SiteShell";
import { DemoBuilderPage } from "@/components/marketing/DemoBuilderPage";

export default async function DemoPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <SiteShell locale={locale}>
      <DemoBuilderPage locale={locale} />
    </SiteShell>
  );
}
