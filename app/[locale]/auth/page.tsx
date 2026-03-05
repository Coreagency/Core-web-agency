import { SiteShell } from "@/components/site/SiteShell";
import { AuthCard } from "@/components/auth/AuthCard";

export default async function AuthPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SiteShell locale={locale}>
      <section className="container flex min-h-[70vh] items-center justify-center py-12">
        <AuthCard locale={locale} />
      </section>
    </SiteShell>
  );
}
