import { getTranslations } from "next-intl/server";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCaseStudies, getLeads, getServices } from "@/lib/data";

export default async function DashboardPage() {
  const t = await getTranslations("dashboard");
  const [leads, services, studies] = await Promise.all([
    getLeads({ page: 1, pageSize: 1 }),
    getServices(),
    getCaseStudies({ publishedOnly: false })
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{t("overviewTitle")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("overviewDescription")}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("totalLeads")}</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-bold tabular-nums">{leads.count}</span>
          </CardContent>
        </Card>
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("activeServices")}</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-bold tabular-nums">{services.length}</span>
          </CardContent>
        </Card>
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("publishedCaseStudies")}</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-bold tabular-nums">{studies.filter((i) => i.published).length}</span>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
