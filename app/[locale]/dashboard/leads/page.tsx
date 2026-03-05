import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { getLeads, getTeamMembers, getUserPreference } from "@/lib/data";
import { LeadsTable } from "@/components/dashboard/LeadsTable";
import { getCurrentUserRole } from "@/lib/authz";
import { isLocale } from "@/i18n/routing";

export default async function DashboardLeadsPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    q?: string;
    page?: string;
    status?: string;
    owner?: string;
    from?: string;
    to?: string;
    view?: string;
  }>;
}) {
  const { locale } = await params;
  const qp = await searchParams;
  const t = await getTranslations("leadsTable");
  const q = qp.q ?? "";
  const page = Number(qp.page ?? "1");
  const safePage = Number.isFinite(page) && page > 0 ? page : 1;
  const status = qp.status as "new" | "contacted" | "proposal" | "won" | "lost" | undefined;
  const owner = qp.owner ?? "";
  const from = qp.from ?? "";
  const to = qp.to ?? "";
  const view = (qp.view as "all" | "hot" | "unassigned" | "due" | "won" | undefined) ?? "all";

  const current = await getCurrentUserRole();
  const hasParams = q || status || owner || from || to || view !== "all";
  if (!hasParams && current.user) {
    const pref = await getUserPreference(current.user.id, "leads_filters") as { q?: string; status?: string; owner?: string; from?: string; to?: string; view?: string } | null;
    if (pref && (pref.q || pref.status || pref.owner || pref.from || pref.to || pref.view)) {
      const sp = new URLSearchParams();
      if (pref.q) sp.set("q", pref.q);
      if (pref.status) sp.set("status", pref.status);
      if (pref.owner) sp.set("owner", pref.owner);
      if (pref.from) sp.set("from", pref.from);
      if (pref.to) sp.set("to", pref.to);
      if (pref.view && pref.view !== "all") sp.set("view", pref.view);
      if (sp.toString()) redirect(`/${locale}/dashboard/leads?${sp.toString()}`);
    }
  }

  const [{ items, count }, members] = await Promise.all([
    getLeads({
      search: q,
      status,
      ownerId: owner || undefined,
      fromDate: from || undefined,
      toDate: to || undefined,
      view,
      page: safePage,
      pageSize: 10
    }),
    getTeamMembers()
  ]);
  const totalPages = Math.ceil(count / 10);
  const isEmpty = count === 0 && !q && !status && !owner && !from && !to && view === "all";
  const tDashboard = await getTranslations("dashboard");

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{t("title")}</h2>
      <p className="text-muted-foreground">{t("description")}</p>
      {isEmpty ? (
        <div className="rounded-xl border border-border/80 bg-card p-8 text-center">
          <p className="text-muted-foreground">{tDashboard("emptyStateLeads")}</p>
          <a
            href={`/${locale}/contact`}
            className="mt-4 inline-block font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
          >
            {tDashboard("emptyStateLeadsAction")}
          </a>
        </div>
      ) : (
        <LeadsTable
          locale={isLocale(locale) ? locale : "en"}
          leads={items}
          page={safePage}
          totalPages={Math.max(1, totalPages)}
          search={q}
          members={members}
          status={status ?? ""}
          owner={owner}
          from={from}
          to={to}
          view={view}
          isAdmin={current.role === "admin"}
        />
      )}
    </div>
  );
}
