import { useTranslations } from "next-intl";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Lead, Profile } from "@/lib/supabase/types";
import { LeadStatusSelect } from "@/components/dashboard/LeadStatusSelect";
import { LeadOwnerSelect } from "@/components/dashboard/LeadOwnerSelect";
import { SendFollowUpButton } from "@/components/dashboard/SendFollowUpButton";
import { SaveFiltersButton } from "@/components/dashboard/SaveFiltersButton";

type Props = {
  locale: string;
  leads: Lead[];
  page: number;
  totalPages: number;
  search: string;
  members: Profile[];
  status: string;
  owner: string;
  from: string;
  to: string;
  view: "all" | "hot" | "unassigned" | "due" | "won";
  isAdmin: boolean;
};

function buildLeadsUrl(
  locale: string,
  params: { q: string; status: string; owner: string; from: string; to: string; view: string; page?: number }
) {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.status) sp.set("status", params.status);
  if (params.owner) sp.set("owner", params.owner);
  if (params.from) sp.set("from", params.from);
  if (params.to) sp.set("to", params.to);
  if (params.view && params.view !== "all") sp.set("view", params.view);
  if (params.page && params.page > 1) sp.set("page", String(params.page));
  const qs = sp.toString();
  return `/${locale}/dashboard/leads${qs ? `?${qs}` : ""}`;
}

export function LeadsTable({ locale, leads, page, totalPages, search, members, status, owner, from, to, view, isAdmin }: Props) {
  const t = useTranslations();
  const base = { q: search, status, owner, from, to, view };
  return (
    <div className="space-y-4">
      <form className="grid gap-3 rounded-xl border bg-background p-3 md:grid-cols-6" action={`/${locale}/dashboard/leads`}>
        <Input name="q" defaultValue={search} placeholder={t("common.search")} className="max-w-sm" />
        <select name="status" defaultValue={status} className="h-10 rounded-md border bg-background px-2 text-sm">
          <option value="">{t("leadsTable.allStatuses")}</option>
          <option value="new">{t("leadsTable.statuses.new")}</option>
          <option value="contacted">{t("leadsTable.statuses.contacted")}</option>
          <option value="proposal">{t("leadsTable.statuses.proposal")}</option>
          <option value="won">{t("leadsTable.statuses.won")}</option>
          <option value="lost">{t("leadsTable.statuses.lost")}</option>
        </select>
        <select name="owner" defaultValue={owner} className="h-10 rounded-md border bg-background px-2 text-sm">
          <option value="">{t("leadsTable.allOwners")}</option>
          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.full_name || member.id}
            </option>
          ))}
        </select>
        <Input name="from" type="date" defaultValue={from} />
        <Input name="to" type="date" defaultValue={to} />
        <select name="view" defaultValue={view} className="h-10 rounded-md border bg-background px-2 text-sm">
          <option value="all">{t("leadsTable.savedViewAll")}</option>
          <option value="hot">{t("leadsTable.savedViewHot")}</option>
          <option value="unassigned">{t("leadsTable.savedViewUnassigned")}</option>
          <option value="due">{t("leadsTable.savedViewDue")}</option>
          <option value="won">{t("leadsTable.savedViewWon")}</option>
        </select>
        <Button variant="outline">{t("common.search")}</Button>
      </form>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" asChild>
          <a href={buildLeadsUrl(locale, { ...base, view: "all" })}>{t("leadsTable.savedViewAll")}</a>
        </Button>
        <Button variant="outline" asChild>
          <a href={buildLeadsUrl(locale, { ...base, view: "hot" })}>{t("leadsTable.savedViewHot")}</a>
        </Button>
        <Button variant="outline" asChild>
          <a href={buildLeadsUrl(locale, { ...base, view: "unassigned" })}>{t("leadsTable.savedViewUnassigned")}</a>
        </Button>
        <Button variant="outline" asChild>
          <a href={buildLeadsUrl(locale, { ...base, view: "due" })}>{t("leadsTable.savedViewDue")}</a>
        </Button>
        <Button variant="outline" asChild>
          <a href={buildLeadsUrl(locale, { ...base, view: "won" })}>{t("leadsTable.savedViewWon")}</a>
        </Button>
        <SaveFiltersButton q={search} status={status} owner={owner} from={from} to={to} view={view} />
        {isAdmin ? (
          <Button variant="outline" asChild>
            <a href="/api/export/leads">{t("leadsTable.exportCsv")}</a>
          </Button>
        ) : null}
      </div>

      <div className="rounded-xl border bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("leadsTable.name")}</TableHead>
              <TableHead>{t("leadsTable.email")}</TableHead>
              <TableHead>{t("leadsTable.projectType")}</TableHead>
              <TableHead>{t("leadsTable.budgetRange")}</TableHead>
              <TableHead>{t("leadsTable.timeline")}</TableHead>
              <TableHead>{t("leadsTable.priority")}</TableHead>
              <TableHead>{t("leadsTable.status")}</TableHead>
              <TableHead>{t("leadsTable.owner")}</TableHead>
              <TableHead>{t("leadsTable.followUpAt")}</TableHead>
              <TableHead>{t("leadsTable.followUpCount")}</TableHead>
              <TableHead>{t("leadsTable.followUpAction")}</TableHead>
              <TableHead>{t("leadsTable.phone")}</TableHead>
              <TableHead>{t("leadsTable.company")}</TableHead>
              <TableHead>{t("leadsTable.message")}</TableHead>
              <TableHead>{t("leadsTable.createdAt")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.length === 0 ? (
              <TableRow>
                <TableCell colSpan={15}>{t("leadsTable.empty")}</TableCell>
              </TableRow>
            ) : (
              leads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell>{lead.name}</TableCell>
                  <TableCell>{lead.email}</TableCell>
                  <TableCell>{lead.project_type || "-"}</TableCell>
                  <TableCell>{lead.budget_range || "-"}</TableCell>
                  <TableCell>{lead.timeline || "-"}</TableCell>
                  <TableCell>{lead.priority}</TableCell>
                  <TableCell>
                    {isAdmin ? <LeadStatusSelect leadId={lead.id} value={lead.status} /> : t(`leadsTable.statuses.${lead.status}`)}
                  </TableCell>
                  <TableCell>
                    {isAdmin ? (
                      <LeadOwnerSelect leadId={lead.id} ownerId={lead.owner_id} members={members} />
                    ) : (
                      lead.owner_name || t("leadsTable.unassigned")
                    )}
                  </TableCell>
                  <TableCell>{lead.follow_up_at ? new Date(lead.follow_up_at).toLocaleDateString(locale) : "-"}</TableCell>
                  <TableCell>{lead.follow_up_count}</TableCell>
                  <TableCell>
                    {isAdmin ? <SendFollowUpButton leadId={lead.id} /> : "-"}
                  </TableCell>
                  <TableCell>{lead.phone || "-"}</TableCell>
                  <TableCell>{lead.company || "-"}</TableCell>
                  <TableCell className="max-w-sm truncate">{lead.message}</TableCell>
                  <TableCell>{new Date(lead.created_at).toLocaleDateString(locale)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" disabled={page <= 1} asChild>
          <a href={buildLeadsUrl(locale, { ...base, page: page - 1 })}>{t("common.previous")}</a>
        </Button>
        <span className="text-sm text-muted-foreground">
          {t("leadsTable.page")} {page} / {Math.max(1, totalPages)}
        </span>
        <Button variant="outline" disabled={page >= totalPages} asChild>
          <a href={buildLeadsUrl(locale, { ...base, page: page + 1 })}>{t("common.next")}</a>
        </Button>
      </div>
    </div>
  );
}
