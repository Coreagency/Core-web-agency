import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import { DashboardBreadcrumbs } from "@/components/dashboard/DashboardBreadcrumbs";
import { DashboardOnboardingBanner } from "@/components/dashboard/DashboardOnboardingBanner";

export default async function DashboardLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();
  const user = authData?.user ?? null;
  if (!user) {
    redirect(`/${locale}/auth?next=/${locale}/dashboard`);
  }
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, is_active")
    .eq("id", user.id)
    .single();

  if (profile && (profile as { is_active?: boolean })?.is_active === false) {
    redirect(`/${locale}/auth?reason=deactivated`);
  }

  return (
    <div className="min-h-screen bg-muted/50">
      <div className="print:hidden sticky top-0 z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-sm">
        <Topbar locale={locale} userName={profile?.full_name ?? user.email ?? undefined} />
      </div>
      <div className="container flex flex-col md:flex-row md:py-8">
        <div className="print:hidden">
          <Sidebar locale={locale} />
        </div>
        <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8 print:p-0">
          <div className="print:hidden mb-6">
            <DashboardBreadcrumbs locale={locale} />
            <DashboardOnboardingBanner locale={locale} />
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
