import { getTranslations } from "next-intl/server";

import { getLeadPipeline } from "@/lib/data";
import type { LeadStatus } from "@/lib/supabase/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const statusOrder: LeadStatus[] = ["new", "contacted", "proposal", "won", "lost"];

export default async function DashboardPipelinePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations();
  const pipeline = await getLeadPipeline();
  const totalLeads = statusOrder.reduce((sum, s) => sum + (pipeline[s]?.length ?? 0), 0);
  const isEmpty = totalLeads === 0;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{t("pipeline.title")}</h2>
      <p className="text-muted-foreground">{t("pipeline.description")}</p>
      {isEmpty ? (
        <div className="rounded-xl border border-border/80 bg-card p-8 text-center">
          <p className="text-muted-foreground">{t("dashboard.emptyStatePipeline")}</p>
          <a
            href={`/${locale}/contact`}
            className="mt-4 inline-block font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          >
            {t("dashboard.emptyStateLeadsAction")}
          </a>
        </div>
      ) : (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {statusOrder.map((status) => (
          <Card key={status}>
            <CardHeader>
              <CardTitle className="text-base">{t(`leadsTable.statuses.${status}`)}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {pipeline[status]?.length ?? 0} {t("pipeline.items")}
              </p>
              {(pipeline[status] ?? []).slice(0, 6).map((lead) => (
                <div key={lead.id} className="rounded-md border bg-muted/30 p-2">
                  <p className="text-sm font-medium">{lead.name}</p>
                  <p className="text-xs text-muted-foreground">{lead.company || lead.email}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
      )}
    </div>
  );
}
