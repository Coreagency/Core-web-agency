import { getTranslations } from "next-intl/server";

import { getTeamMembers, type TeamMemberFilter } from "@/lib/data";
import { getCurrentUserRole } from "@/lib/authz";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RoleChangeSelect } from "@/components/dashboard/RoleChangeSelect";
import { TeamFilterButtons } from "@/components/dashboard/TeamFilterButtons";
import { TeamMemberActions } from "@/components/dashboard/TeamMemberActions";
import { TeamPageAddMember } from "@/components/dashboard/TeamPageAddMember";

export default async function DashboardTeamPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const t = await getTranslations("teamPage");
  const { locale } = await params;
  const { status } = await searchParams;
  const filter: TeamMemberFilter = status === "inactive" ? "inactive" : "active";

  const [members, current] = await Promise.all([getTeamMembers(filter), getCurrentUserRole()]);
  const isAdmin = current.role === "admin";
  const currentUserId = current.user?.id ?? "";

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">{t("title")}</h2>
          <p className="text-muted-foreground">{t("description")}</p>
        </div>
        <TeamPageAddMember isAdmin={isAdmin} />
      </div>

      <TeamFilterButtons locale={locale} currentStatus={filter} />

      <Card>
        <CardHeader>
          <CardTitle>{t("members")}</CardTitle>
          <CardDescription>{t("membersDescription")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {members.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("empty")}</p>
          ) : (
            members.map((member) => (
              <div
                key={member.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border bg-muted/20 p-3"
              >
                <p className="font-medium">{member.full_name || member.id}</p>
                <div className="flex items-center gap-3">
                  <RoleChangeSelect
                    profileId={member.id}
                    currentRole={member.role}
                    isAdmin={isAdmin}
                    currentUserId={currentUserId}
                  />
                  <TeamMemberActions
                    profileId={member.id}
                    isActive={member.is_active !== false}
                    currentUserId={currentUserId}
                    isAdmin={isAdmin}
                  />
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
