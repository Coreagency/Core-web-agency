import { getTranslations } from "next-intl/server";

import {
  getAnalyticsSummary,
  getVisitorsSummary,
  getLeadsSummary,
  getTopPages,
  getLeadSources,
  getConversionRate
} from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnalyticsStats } from "@/components/dashboard/AnalyticsStats";
import { AnalyticsTrendChart } from "@/components/dashboard/AnalyticsTrendChart";
import { TopPagesTable } from "@/components/dashboard/TopPagesTable";
import { LeadSourcesChart } from "@/components/dashboard/LeadSourcesChart";
import { getCurrentUserRole } from "@/lib/authz";
import { Button } from "@/components/ui/button";

export default async function DashboardAnalyticsPage() {
  const t = await getTranslations("analyticsPage");
  const [summary, visitors, leads, topPages, leadSources, current] = await Promise.all([
    getAnalyticsSummary(),
    getVisitorsSummary(),
    getLeadsSummary(),
    getTopPages(10, 30),
    getLeadSources(30),
    getCurrentUserRole()
  ]);

  const conversionRate = getConversionRate(summary.pageViews, summary.conversions);

  const primaryStats: { title: string; value: string | number }[] = [
    { title: t("visitorsToday"), value: visitors.today },
    { title: t("visitorsThisWeek"), value: visitors.thisWeek },
    { title: t("visitorsThisMonth"), value: visitors.thisMonth },
    { title: t("leadsToday"), value: leads.today },
    { title: t("totalLeads"), value: leads.total },
    { title: t("conversionRate"), value: `${conversionRate}%` }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{t("title")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t("description")}</p>
        </div>
        {current.role === "admin" ? (
          <Button variant="outline" size="sm" className="shrink-0 rounded-lg font-medium" asChild>
            <a href="/api/export/analytics">{t("exportCsv")}</a>
          </Button>
        ) : null}
      </div>

      <AnalyticsStats items={primaryStats} />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("pageViews")}</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold tabular-nums">{summary.pageViews}</span>
          </CardContent>
        </Card>
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("conversions")}</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold tabular-nums">{summary.conversions}</span>
          </CardContent>
        </Card>
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("bookClicks")}</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold tabular-nums">{summary.bookClicks}</span>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("followUpsSent")}</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-bold tabular-nums">{summary.followUpsSent}</span>
          </CardContent>
        </Card>
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("trendTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <AnalyticsTrendChart
              data={summary.trend}
              viewsLabel={t("trendViews")}
              conversionsLabel={t("trendConversions")}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("topPagesTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <TopPagesTable
              data={topPages}
              pageColumn={t("pageColumn")}
              viewsColumn={t("viewsColumn")}
            />
          </CardContent>
        </Card>
        <Card className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("leadSourcesTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <LeadSourcesChart data={leadSources} />
          </CardContent>
        </Card>
      </div>

      <Card className="dashboard-card border-border/80 bg-card">
        <CardHeader className="pb-1">
          <CardTitle className="text-sm font-medium text-muted-foreground">{t("localeBreakdown")}</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="space-y-2">
            {Object.entries(summary.localeViews).length === 0 ? (
              <p className="text-sm text-muted-foreground">{t("noData")}</p>
            ) : (
              Object.entries(summary.localeViews).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-3 py-2">
                  <span className="text-sm font-medium uppercase tracking-wide text-muted-foreground">{key}</span>
                  <span className="font-semibold tabular-nums">{value}</span>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
