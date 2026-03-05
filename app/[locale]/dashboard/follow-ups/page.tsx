import { getTranslations } from "next-intl/server";

import { getDueFollowUps } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SendFollowUpButton } from "@/components/dashboard/SendFollowUpButton";

export default async function DashboardFollowUpsPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("followUpsPage");
  const leads = await getDueFollowUps();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{t("title")}</h2>
      <p className="text-muted-foreground">{t("description")}</p>
      <div className="grid gap-4">
        {leads.length === 0 ? (
          <Card className="rounded-xl border-border/80">
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">{t("empty")}</p>
              <a
                href={`/${locale}/dashboard/leads`}
                className="mt-4 inline-block font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                {t("emptyAction")}
              </a>
            </CardContent>
          </Card>
        ) : (
          leads.map((lead) => (
            <Card key={lead.id}>
              <CardHeader>
                <CardTitle className="text-base">
                  {lead.name} - {lead.company || lead.email}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="text-sm text-muted-foreground">
                  <p>
                    {t("dueAt")}{" "}
                    {lead.follow_up_at ? new Date(lead.follow_up_at).toLocaleDateString(locale) : "-"}
                  </p>
                  <p>
                    {t("count")} {lead.follow_up_count}
                  </p>
                </div>
                <SendFollowUpButton leadId={lead.id} />
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
