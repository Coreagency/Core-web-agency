import { getTranslations } from "next-intl/server";

import { getLeads, getAnalyticsSummary } from "@/lib/data";
import { getCurrentUserRole } from "@/lib/authz";
import { PrintReportButton } from "@/components/dashboard/PrintReportButton";

export default async function DashboardReportPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("reportPage");
  const current = await getCurrentUserRole();
  if (!current.user) return null;

  const [{ items: leads, count: leadsCount }, summary] = await Promise.all([
    getLeads({ page: 1, pageSize: 500 }),
    getAnalyticsSummary()
  ]);

  return (
    <div className="space-y-6 print:space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 print:pb-2">
        <div>
          <h1 className="text-2xl font-bold print:text-xl">{t("title")}</h1>
          <p className="text-sm text-muted-foreground print:text-xs">
            {new Date().toLocaleDateString(locale, { dateStyle: "long" })}
          </p>
        </div>
        <PrintReportButton />
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold print:text-base">{t("analytics")}</h2>
        <div className="grid grid-cols-2 gap-3 print:grid-cols-4 md:grid-cols-4">
          <div className="rounded-lg border bg-muted/20 p-3 print:p-2">
            <p className="text-xs text-muted-foreground print:text-[10px]">{t("pageViews")}</p>
            <p className="text-xl font-semibold print:text-lg">{summary.pageViews}</p>
          </div>
          <div className="rounded-lg border bg-muted/20 p-3 print:p-2">
            <p className="text-xs text-muted-foreground print:text-[10px]">{t("conversions")}</p>
            <p className="text-xl font-semibold print:text-lg">{summary.conversions}</p>
          </div>
          <div className="rounded-lg border bg-muted/20 p-3 print:p-2">
            <p className="text-xs text-muted-foreground print:text-[10px]">{t("bookClicks")}</p>
            <p className="text-xl font-semibold print:text-lg">{summary.bookClicks}</p>
          </div>
          <div className="rounded-lg border bg-muted/20 p-3 print:p-2">
            <p className="text-xs text-muted-foreground print:text-[10px]">{t("conversionRate")}</p>
            <p className="text-xl font-semibold print:text-lg">{summary.conversionRate}%</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold print:text-base">{t("leads")} ({leadsCount})</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm print:text-xs">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="p-2 text-left font-medium">{t("name")}</th>
                <th className="p-2 text-left font-medium">{t("email")}</th>
                <th className="p-2 text-left font-medium">{t("company")}</th>
                <th className="p-2 text-left font-medium">{t("status")}</th>
                <th className="p-2 text-left font-medium">{t("priority")}</th>
                <th className="p-2 text-left font-medium">{t("createdAt")}</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b">
                  <td className="p-2">{lead.name}</td>
                  <td className="p-2">{lead.email}</td>
                  <td className="p-2">{lead.company || "-"}</td>
                  <td className="p-2">{lead.status}</td>
                  <td className="p-2">{lead.priority}</td>
                  <td className="p-2">{new Date(lead.created_at).toLocaleDateString(locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
